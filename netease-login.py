# 🔑 网易云扫码登录，拿到 VIP cookie
import requests, time, sys

S = requests.Session()
S.headers.update({'User-Agent': 'Mozilla/5.0 (Linux; Android 14)', 'Cookie': 'os=pc'})

r = S.get('https://music.163.com/api/login/qrcode/unikey?type=1').json()
key = r.get('unikey')
if not key:
    print('拿 unikey 失败:', r); sys.exit(1)

url = f'https://music.163.com/login?codekey={key}'
try:
    import qrcode
    qrcode.make(url).save('/sdcard/Download/netease-login.png')
    print('✅ 二维码已保存：/sdcard/Download/netease-login.png')
    print('   打开网易云 App 扫这张图')
except Exception as e:
    print('二维码生成失败:', e)
    print('二维码内容：', url)

print('等待扫码...')
for _ in range(120):
    r = S.get(f'https://music.163.com/api/login/qrcode/client/login?key={key}&type=1').json()
    code = r.get('code')
    if code == 803:
        cookies = '; '.join(f'{k}={v}' for k, v in S.cookies.items())
        print('🎉 登录成功！cookie 已保存到 /sdcard/Download/netease-cookie.txt')
        open('/sdcard/Download/netease-cookie.txt', 'w').write(cookies)
        break
    elif code == 800:
        print('二维码过期，重新跑一次'); break
    elif code == 802:
        print('已扫码，请在手机上确认...')
    time.sleep(2)