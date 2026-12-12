#!/usr/bin/env python3
"""iPhone 自动自签：编译 → 用本机 Apple ID 免费证书签名 → 安装到已配对的 iPhone。

  iphone-sign.py            立即签名并安装
  iphone-sign.py --auto     定时任务用：GitHub 有新版本就更新，签名剩余不足 3 天就续签，否则什么都不做
  iphone-sign.py --enable   开启自动更新和自动续签
  iphone-sign.py --disable  关闭自动续签
  iphone-sign.py --status   查看剩余时间
"""
import datetime, io, json, os, pathlib, plistlib, re, shutil, subprocess, sys, tarfile, tempfile, urllib.request

HERE = pathlib.Path(__file__).resolve().parent
SUPPORT = pathlib.Path.home() / 'Library/Application Support/NodeSeekSigner'
STATE = SUPPORT / 'state.json'
LABEL = 'app.nodeseek.client.signer'
REPO = 'Like0325-ZYFDB/nodeseek-client'
PLIST = pathlib.Path.home() / 'Library/LaunchAgents' / (LABEL + '.plist')
now = lambda: datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None)


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def notify(msg):
    run(['osascript', '-e', 'on run a', '-e', 'display notification (item 1 of a) with title "NodeSeek 自动更新"', '-e', 'end run', msg])


def die(msg):
    print('✗ ' + msg)
    if '--auto' in sys.argv:
        notify(msg)
    sys.exit(1)


def vnum(v):
    return tuple(int(x) for x in re.findall(r'\d+', v or '')[:3]) or (0,)


def project_version():
    m = re.search(r'MARKETING_VERSION = ([\d.]+);', (project() / 'NodeSeek.xcodeproj/project.pbxproj').read_text())
    return m.group(1) if m else '0'


def latest():
    """GitHub 上最新发布的版本号，查不到返回 None"""
    try:
        req = urllib.request.Request('https://api.github.com/repos/%s/releases/latest' % REPO, headers={'Accept': 'application/vnd.github+json', 'User-Agent': 'nodeseek-signer'})
        tag = json.load(urllib.request.urlopen(req, timeout=15)).get('tag_name', '')
        return tag if re.fullmatch(r'v?\d+\.\d+\.\d+', tag) else None
    except Exception as e:
        print('• 检查更新失败：%s' % e)
        return None


def fetch(tag):
    """下载该版本的源码，只取 ios/ 和 core/，在这里合并网页脚本（不运行下载来的任何脚本），替换定时任务用的工程"""
    url = 'https://codeload.github.com/%s/tar.gz/refs/tags/%s' % (REPO, tag)
    data = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'nodeseek-signer'}), timeout=120).read()
    dst = pathlib.Path(tempfile.mkdtemp(prefix='nodeseek-src-', dir=SUPPORT))
    with tarfile.open(fileobj=io.BytesIO(data), mode='r:gz') as t:
        for m in t.getmembers():
            parts = pathlib.PurePosixPath(m.name).parts[1:]  # 去掉顶层的 仓库名-版本/
            if not parts or parts[0] not in ('ios', 'core') or '..' in parts or not (m.isfile() or m.isdir()):
                continue
            out = dst.joinpath(*parts)
            if m.isdir():
                out.mkdir(parents=True, exist_ok=True)
            else:
                out.parent.mkdir(parents=True, exist_ok=True); out.write_bytes(t.extractfile(m).read())
    js, css = (dst / 'core/app.js').read_text(), (dst / 'core/app.css').read_text()
    (dst / 'ios/NodeSeek/app.js').write_text(js.replace("/*__CSS__*/''", json.dumps(css, ensure_ascii=False)))
    if not (dst / 'ios/NodeSeek.xcodeproj').exists():
        shutil.rmtree(dst, ignore_errors=True); raise RuntimeError('下载的源码里没有 iOS 工程')
    old = SUPPORT / 'ios'
    if old.exists():
        shutil.rmtree(old)
    shutil.move(str(dst / 'ios'), str(old)); shutil.rmtree(dst, ignore_errors=True)


def project():
    local = HERE.parent / 'ios'
    return local if (local / 'NodeSeek.xcodeproj').exists() else SUPPORT / 'ios'


def load():
    try:
        return json.loads(STATE.read_text())
    except Exception:
        return {}


def remaining(st):
    return (datetime.datetime.fromisoformat(st['expires']) - now()).total_seconds() / 86400 if st.get('expires') else -1


def team():
    pem = run(['security', 'find-certificate', '-a', '-c', 'Apple Development', '-p']).stdout
    for block in re.findall(r'-----BEGIN CERTIFICATE-----.*?-----END CERTIFICATE-----', pem, re.S):
        sub = run(['openssl', 'x509', '-noout', '-subject', '-checkend', '0'], input=block)
        m = re.search(r'OU\s*=\s*([A-Z0-9]{10})', sub.stdout)
        if sub.returncode == 0 and m:
            return m.group(1)
    die('没有找到有效的开发证书。请打开 Xcode → Settings → Accounts 登录 Apple ID。')


def phones():
    f = pathlib.Path(tempfile.mkdtemp()) / 'd.json'
    run(['xcrun', 'devicectl', 'list', 'devices', '--json-output', str(f)])
    out = []
    for d in json.loads(f.read_text()).get('result', {}).get('devices', []):
        hw, cp = d.get('hardwareProperties', {}), d.get('connectionProperties', {})
        if hw.get('platform') == 'iOS' and hw.get('reality') == 'physical' and hw.get('deviceType') == 'iPhone' and cp.get('pairingState') == 'paired':
            out.append((d['identifier'], hw.get('udid'), hw.get('marketingName', 'iPhone'), cp.get('tunnelState')))
    return out


def set_aside(app_id):
    """Xcode 会一直复用没过期的描述文件，续签不会延长有效期；先把本 App 的旧文件移开，让 Apple 重新签发。"""
    moved, keep = [], SUPPORT / 'old-profiles'
    keep.mkdir(parents=True, exist_ok=True)
    for d in ('Library/Developer/Xcode/UserData/Provisioning Profiles', 'Library/MobileDevice/Provisioning Profiles'):
        folder = pathlib.Path.home() / d
        for f in folder.glob('*.mobileprovision') if folder.exists() else []:
            try:
                p = plistlib.loads(subprocess.run(['security', 'cms', '-D', '-i', str(f)], capture_output=True).stdout)
            except Exception:
                continue
            if p.get('Entitlements', {}).get('application-identifier') == app_id:
                shutil.move(str(f), keep / f.name)
                moved.append((str(keep / f.name), f))
    return moved


def install():
    st = load()
    devs = [d for d in phones() if d[3] != 'unavailable']
    if not devs:
        if '--auto' in sys.argv and remaining(st) >= 1:  # 手机不在身边：下次再试，别每 4 小时弹一次通知
            print('• 没找到 iPhone，下次再试'); sys.exit(0)
        die('没有找到可用的 iPhone。请用数据线连接，或确认手机与 Mac 在同一 Wi-Fi 并已解锁。' + ('签名不到 1 天就过期了。' if remaining(st) > 0 else ''))
    want = st.get('device')
    dev = next((d for d in devs if d[0] == want), devs[0])
    tid = team()
    bundle = 'app.nodeseek.client.' + tid.lower()
    build = SUPPORT / 'build'
    print('• 正在编译并签名（首次约 1 分钟）…')
    moved = set_aside(tid + '.' + bundle)
    r = run(['xcodebuild', '-project', str(project() / 'NodeSeek.xcodeproj'), '-target', 'NodeSeek', '-configuration', 'Release', '-sdk', 'iphoneos', '-allowProvisioningUpdates', '-allowProvisioningDeviceRegistration',
             'DEVELOPMENT_TEAM=' + tid, 'PRODUCT_BUNDLE_IDENTIFIER=' + bundle, 'SYMROOT=' + str(build), 'OBJROOT=' + str(build / 'obj'), 'build'])
    if r.returncode:
        for old, src in moved:  # 没换到新描述文件，把旧的放回去
            if not src.exists():
                shutil.move(old, src)
        errs = re.findall(r'error: .*', r.stdout + r.stderr)
        die('签名失败：' + (errs[0] if errs else '请在 Xcode 中打开 ios/NodeSeek.xcodeproj 查看'))
    app = build / 'Release-iphoneos/NodeSeek.app'
    prof = plistlib.loads(subprocess.run(['security', 'cms', '-D', '-i', str(app / 'embedded.mobileprovision')], capture_output=True).stdout)
    if dev[1] not in prof.get('ProvisionedDevices', []):
        die('签名里不包含这台 iPhone，请用数据线连接一次后重试。')
    print('• 正在安装到 ' + dev[2] + ' …')
    r = run(['xcrun', 'devicectl', 'device', 'install', 'app', '--device', dev[0], str(app)])
    if r.returncode:
        die('安装失败：' + ((r.stderr or r.stdout).strip().splitlines() or ['未知错误'])[0])
    SUPPORT.mkdir(parents=True, exist_ok=True)
    ver = project_version()
    STATE.write_text(json.dumps({'device': dev[0], 'expires': prof['ExpirationDate'].isoformat(), 'installed': now().isoformat(), 'bundle': bundle, 'version': ver}))
    if '--auto' in sys.argv and ver != st.get('version') and st.get('version'):
        notify('已更新到 v' + ver)
    print('✓ 已安装，签名有效期到 ' + (prof['ExpirationDate'] + (datetime.datetime.now() - datetime.datetime.utcnow())).strftime('%m-%d %H:%M'))
    print('  首次安装请在手机上：设置 → 通用 → VPN与设备管理 → 信任开发者')


def enable():
    # 定时任务读不到桌面文件夹，所以放一份到「应用程序支持」
    SUPPORT.mkdir(parents=True, exist_ok=True)
    shutil.copytree(HERE.parent / 'ios', SUPPORT / 'ios', dirs_exist_ok=True)
    shutil.copy2(__file__, SUPPORT / 'iphone-sign.py')
    PLIST.parent.mkdir(exist_ok=True)
    PLIST.write_bytes(plistlib.dumps({'Label': LABEL, 'ProgramArguments': ['/usr/bin/python3', str(SUPPORT / 'iphone-sign.py'), '--auto'], 'StartInterval': 14400, 'RunAtLoad': True,
                                      'StandardOutPath': str(SUPPORT / 'log.txt'), 'StandardErrorPath': str(SUPPORT / 'log.txt')}))
    dom = 'gui/' + str(os.getuid())
    run(['launchctl', 'bootout', dom, str(PLIST)])
    r = run(['launchctl', 'bootstrap', dom, str(PLIST)])
    print('✓ 已开启：每 4 小时检查一次，GitHub 有新版本就自动更新，签名剩余不足 3 天时自动续签' if r.returncode == 0 else '✗ ' + r.stderr)


def disable():
    run(['launchctl', 'bootout', 'gui/' + str(os.getuid()), str(PLIST)])
    if PLIST.exists():
        PLIST.unlink()
    print('✓ 已关闭自动续签')


if '--enable' in sys.argv:
    enable()
elif '--disable' in sys.argv:
    disable()
elif '--status' in sys.argv:
    st = load(); d = remaining(st)
    print('签名剩余 %.1f 天' % d if d > 0 else '尚未安装或签名已过期')
    print('已安装版本：' + (st.get('version') or '未知'))
    print('自动更新和续签：' + ('已开启' if PLIST.exists() else '未开启'))
elif '--auto' in sys.argv:
    st = load(); tag = latest(); SUPPORT.mkdir(parents=True, exist_ok=True)
    newer = tag and vnum(tag) > vnum(st.get('version')) and vnum(tag) > vnum(project_version() if (project() / 'NodeSeek.xcodeproj').exists() else '0')
    if newer:
        print('• 发现新版本 ' + tag + '，正在下载…')
        try:
            fetch(tag)
        except Exception as e:
            print('✗ 下载新版本失败：%s' % e); newer = False
    if newer or (tag and vnum(tag) > vnum(st.get('version'))) or remaining(st) < 3:
        install()
else:
    install()
