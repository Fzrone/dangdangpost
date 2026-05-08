#!/usr/bin/env python3
"""
当当网登录 - 滑动验证码 + 密码登录 完整模拟 (Python)

流程: getRankey → isShowSlide → getSlidingVerifyCode → OpenCV计算偏移 → checkSlidingVerifyCode → accountLogin

签名算法:
    1. 参数按 key 字母序排列, 排除 sign
    2. 构建 query string: k1=v1&k2=v2...
    3. URL decode
    4. MD5 → hex 字符串
    5. AES-128-CBC 加密, key=rankey, IV="0102030405060708"
    6. Base64 输出

密码加密: AES-128-CBC, key="qrcode_p@ssw0rdK", IV="0102030405060708"
滑块计算: Canny边缘检测 + 模板匹配, x_ratio = match_x / bg_width
"""

import hashlib, json, random, time, urllib.parse, os
from base64 import b64encode
from typing import Optional, Tuple
import requests
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad

# ---------- 常量 ----------
BASE_URL = "https://login.dangdang.com"
COOKIE_DOMAIN = ".dangdang.com"
IV = b"0102030405060708"
PWD_KEY = "qrcode_p@ssw0rdK"  # base64("cXJjb2RlX3BAc3N3MHJkSw==")

# ---------- 全局状态 ----------
session = requests.Session()
_permanent_id: str = ""
_slider_images_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "slider_images")

session.headers.update({
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/145.0.0.0 Safari/537.36",
    "Accept": "application/json, text/plain, */*",
    "Content-Type": "application/x-www-form-urlencoded",
    "Origin": BASE_URL,
    "Referer": f"{BASE_URL}/",
})


# ---------- 加密工具 ----------
def md5(s: str) -> str:
    return hashlib.md5(s.encode()).hexdigest()


def aes_encrypt(plaintext: str, key_str: str) -> str:
    """AES-128-CBC, key UTF8 字节, IV 固定"""
    key_bytes = key_str.encode("utf-8")
    blen = len(key_bytes)
    if blen == 0:
        key_bytes = bytes(16)
    elif blen < 16:
        key_bytes += b"\x00" * (16 - blen)
    elif 16 < blen < 24:
        key_bytes += b"\x00" * (24 - blen)
    elif 24 < blen < 32:
        key_bytes += b"\x00" * (32 - blen)
    elif blen > 32:
        key_bytes = key_bytes[:32]
    cipher = AES.new(key_bytes, AES.MODE_CBC, IV)
    return b64encode(cipher.encrypt(pad(plaintext.encode(), AES.block_size))).decode()


def generate_sign(params: dict, rankey: str) -> str:
    keys = sorted(k for k in params if k != "sign")
    qs = "&".join(f"{k}={params[k]}" for k in keys)
    qs = urllib.parse.unquote(qs)
    return aes_encrypt(md5(qs), rankey)


def build_signed_params(extra: dict, rankey: str, request_id: str,
                        pid: Optional[str] = None) -> dict:
    params = {
        "t": int(time.time() * 1000),
        "ct": "pc",
        "permanent_id": pid or _permanent_id,
        "requestId": request_id,
    }
    params.update(extra)
    params["sign"] = generate_sign(params, rankey)
    return params


# ---------- 滑块图像分析 ----------
def download_image(url: str, filename: str) -> str:
    path = os.path.join(_slider_images_dir, filename)
    os.makedirs(_slider_images_dir, exist_ok=True)
    r = requests.get(url, headers={"User-Agent": session.headers["User-Agent"]}, timeout=15)
    with open(path, "wb") as f:
        f.write(r.content)
    return path


def calc_slider_offset(bg_url: str, slide_url: str) -> float:
    """
    下载背景图和滑块图, 用 Canny 边缘 + 模板匹配计算 x 偏移量.
    返回 x_ratio (0~1), 对应 JS 中 t.left / 350 的 x 值.
    """
    try:
        import cv2
        import numpy as np
    except ImportError:
        print("  [!] OpenCV 未安装, 运行: pip3 install opencv-python-headless")
        return -1.0

    bg_path = download_image(bg_url, "_bg.jpg")
    slide_path = download_image(slide_url, "_slide.png")

    bg = cv2.imread(bg_path)
    slide = cv2.imread(slide_path)
    if bg is None or slide is None:
        print("  [!] 图片读取失败")
        return -1.0

    bg_w = bg.shape[1]
    slide_w = slide.shape[1]

    bg_gray = cv2.cvtColor(bg, cv2.COLOR_BGR2GRAY)
    slide_gray = cv2.cvtColor(slide, cv2.COLOR_BGR2GRAY)

    bg_canny = cv2.Canny(bg_gray, 50, 150)
    slide_canny = cv2.Canny(slide_gray, 50, 150)

    result = cv2.matchTemplate(bg_canny, slide_canny, cv2.TM_CCOEFF_NORMED)
    _, max_val, _, max_loc = cv2.minMaxLoc(result)

    match_x = max_loc[0]
    x_ratio = round(match_x / bg_w, 6)
    print(f"  [OpenCV] 图片: {bg_w}x{bg.shape[0]} / {slide_w}x{slide.shape[0]}")
    print(f"  [OpenCV] Canny匹配: x={match_x}, 置信度={max_val:.4f}")
    print(f"  [OpenCV] x_ratio = {match_x}/{bg_w} = {x_ratio}")
    return x_ratio


# ---------- API 调用 ----------
def get_rankey() -> dict:
    global _permanent_id
    ts = int(time.time() * 1000)
    pid = f"{ts}{random.randint(100000, 999999)}{random.randint(100000000000000, 999999999999999)}"
    _permanent_id = pid
    session.cookies.set("__permanent_id", pid, domain=COOKIE_DOMAIN)
    resp = session.post(
        f"{BASE_URL}/api/customer/loginapi/getRankey",
        data={"t": ts, "ct": "pc", "permanent_id": pid, "requestId": ""},
        timeout=10,
    )
    r = resp.json()
    print(f"[getRankey] {json.dumps(r, ensure_ascii=False)}")
    return r


def is_show_slide(rankey: str, request_id: str) -> dict:
    resp = session.post(
        f"{BASE_URL}/api/customer/loginapi/isShowSlide",
        data=build_signed_params({}, rankey, request_id),
        timeout=10,
    )
    r = resp.json()
    print(f"[isShowSlide] {json.dumps(r, ensure_ascii=False)}")
    return r


def get_sliding_verify_code(rankey: str, request_id: str) -> dict:
    resp = session.post(
        f"{BASE_URL}/api/customer/loginapi/getSlidingVerifyCode",
        data=build_signed_params({"situation": "login"}, rankey, request_id),
        timeout=10,
    )
    r = resp.json()
    print(f"[getSlidingVerifyCode] {r.get('errorCode')} {r.get('errorMsg')}")
    d = r.get("data", {})
    if d:
        for k in ("slideImg", "bgImg", "y", "token", "encryptKey"):
            print(f"  {k}: {d.get(k)}")
    return r


def check_sliding_verify_code(
    verify_token: str, encrypt_key: str, x: float, y: float,
    slide_cost_time: int, rankey: str, request_id: str
) -> dict:
    point_json = aes_encrypt(json.dumps({"x": x, "y": y}), encrypt_key)
    resp = session.post(
        f"{BASE_URL}/api/customer/loginapi/checkSlidingVerifyCode",
        data=build_signed_params(
            {
                "situation": "login",
                "verifyToken": verify_token,
                "slide_cost_time": slide_cost_time,
                "need_new_verifydata": 0,
                "point_json": point_json,
            },
            rankey,
            request_id,
        ),
        timeout=10,
    )
    r = resp.json()
    print(f"[checkSlidingVerifyCode] {json.dumps(r, ensure_ascii=False)}")
    return r


def account_login(
    username: str, password: str, rankey: str, request_id: str,
    slider_token: str = "", check_code: str = "", check_code_type: str = "1"
) -> dict:
    """密码登录 (需要先通过滑块验证, 传入 slider_token 和 check_code)"""
    encrypted_pwd = aes_encrypt(password, PWD_KEY)
    extra = {
        "username": username,
        "password": encrypted_pwd,
        "autokey": "off",
        "check_code_type": check_code_type,
    }
    if slider_token:
        extra["token"] = slider_token
    if check_code:
        extra["check_code"] = check_code
    resp = session.post(
        f"{BASE_URL}/api/customer/loginapi/accountLogin",
        data=build_signed_params(extra, rankey, request_id),
        timeout=10,
    )
    r = resp.json()
    print(f"[accountLogin] {json.dumps(r, ensure_ascii=False)}")
    return r


# ---------- 主流程 ----------
def do_slider_verify(rankey: str, request_id: str) -> Tuple[Optional[dict], str]:
    """执行滑块验证, 返回 (checkSlidingVerifyCode 响应, slider_token)"""
    r = get_sliding_verify_code(rankey, request_id)
    if r.get("errorCode") != "0":
        print(f"  [!] 获取滑块数据失败: {r.get('errorMsg')}")
        return None, ""

    d = r["data"]
    slider_token = d["token"]
    encrypt_key = d["encryptKey"]
    y = d["y"]
    bg_img = d["bgImg"]
    slide_img = d["slideImg"]

    # 用 OpenCV 自动计算 x
    x_ratio = calc_slider_offset(bg_img, slide_img)
    if x_ratio < 0:
        return None, slider_token

    slide_cost = random.randint(800, 1500)
    result = check_sliding_verify_code(
        slider_token, encrypt_key, x_ratio, y, slide_cost, rankey, request_id
    )
    return result, slider_token


def login_with_password(username: str, password: str) -> dict:
    """完整的密码登录流程"""
    print("=" * 60)
    print("  当当网登录 - 密码登录 + 滑动验证码")
    print("=" * 60)

    # Step 1: 初始化 session
    session.get(f"{BASE_URL}/", timeout=15)

    # Step 2: getRankey
    r1 = get_rankey()
    if r1.get("errorCode") != "0":
        return {"success": False, "error": f"getRankey失败: {r1.get('errorMsg')}"}
    rankey = r1["rankey"]
    request_id = r1["requestId"]

    # Step 3: 检查是否需要滑块
    slider_token = ""
    check_code = ""
    r2 = is_show_slide(rankey, request_id)
    if r2.get("showSlide") == "1":
        print("\n[!] 需要滑动验证码, 自动计算偏移量...")
        slide_result, slider_token = do_slider_verify(rankey, request_id)
        if not slide_result or slide_result.get("errorCode") != "0":
            err = slide_result.get("errorMsg") if slide_result else "计算失败"
            return {"success": False, "error": f"滑块验证失败: {err}"}
        # 提取滑块验证返回的 checkCode
        check_code = (slide_result.get("data", {}) or {}).get("checkCode", "") or ""
        print(f"\n[✓] 滑块验证通过 (checkCode={check_code}), 开始密码登录...\n")

    # Step 4: 密码登录 (携带滑块 token/check_code)
    r4 = account_login(username, password, rankey, request_id, slider_token, check_code)
    if r4.get("errorCode") == "0":
        print(f"\n[✓] 登录成功! bindMobileFlag={r4.get('bindMobileFlag')}")
        return {"success": True, "data": r4}
    else:
        err_msg = r4.get("errorMsg", "未知错误")
        pwd_left = r4.get("pwd_err_left_count", "?")
        print(f"\n[✗] 登录失败: {err_msg} (剩余尝试次数: {pwd_left})")
        return {"success": False, "error": err_msg}


def main():
    # 使用命令行参数或默认值
    import sys
    username = sys.argv[1] if len(sys.argv) > 1 else "13800138000"
    password = sys.argv[2] if len(sys.argv) > 2 else "test123456"

    result = login_with_password(username, password)
    print(f"\n最终结果: {'成功' if result['success'] else '失败'}")
    return result


if __name__ == "__main__":
    main()
