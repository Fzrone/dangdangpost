# 当当网自动登录 (Dangdang Auto Login)

模拟当当网密码登录流程，自动处理滑动验证码，使用 OpenCV 图像识别技术计算滑块偏移量。

## 目录

- [项目概述](#项目概述)
- [文件结构](#文件结构)
- [环境准备](#环境准备)
- [安装依赖](#安装依赖)
- [使用方法](#使用方法)
- [核心流程详解](#核心流程详解)
- [API 接口说明](#api-接口说明)
- [签名算法](#签名算法)
- [滑块验证码识别原理](#滑块验证码识别原理)
- [常见问题](#常见问题)
- [免责声明](#免责声明)

## 项目概述

本项目实现了当当网完整的登录流程，核心功能包括：

- **Session 管理**：使用 `requests.Session` 保持会话状态，自动管理 Cookie
- **签名算法**：参数排序 → MD5 摘要 → AES-128-CBC 加密，完整复现前端签名逻辑
- **密码加密**：AES-128-CBC 加密，与前端 JS 加密逻辑一致
- **滑动验证码处理**：OpenCV 图像识别，Canny 边缘检测 + 模板匹配计算滑块偏移量
- **完整登录流程**：从初始化到登录成功的一站式自动化

## 文件结构

```
dangdangpost/
├── app.js                  # 当当网前端登录页面 JS (Webpack 打包)
├── dangdang_slider.py      # 自动登录 Python 脚本 (核心)
├── slider_images/          # 滑块验证码图片缓存目录 (运行后自动生成)
└── README.md               # 本教程
```

## 环境准备

### 系统要求

- Python 3.7+
- pip (Python 包管理器)
- 网络连接

### 依赖库

| 依赖 | 用途 |
|------|------|
| `requests` | HTTP 请求库，管理会话与 Cookie |
| `pycryptodome` | AES 加密算法（CBC 模式） |
| `opencv-python-headless` | OpenCV 图像处理，用于滑块偏移计算 |
| `numpy` | 数值计算，OpenCV 依赖 |

## 安装依赖

```bash
# 克隆或进入项目目录
cd dangdangpost

# 安装必要依赖
pip3 install requests pycryptodome opencv-python-headless numpy
```

> **注意**：`opencv-python-headless` 是服务器版，不含 GUI 组件，体积更小。如果在桌面环境开发，也可以安装 `opencv-python`。

验证安装：

```bash
python3 -c "import cv2; print('OpenCV 版本:', cv2.__version__)"
python3 -c "from Crypto.Cipher import AES; print('pycryptodome 已就绪')"
```

## 使用方法

### 命令行运行

```bash
# 使用默认账号 (仅用于测试流程)
python3 dangdang_slider.py

# 指定用户名和密码
python3 dangdang_slider.py "your_username" "your_password"
```

### 作为模块导入

```python
from dangdang_slider import login_with_password

result = login_with_password("13800138000", "your_password")
if result["success"]:
    print("登录成功!")
else:
    print(f"登录失败: {result['error']}")
```

### 分步执行

```python
from dangdang_slider import (
    login_with_password, get_rankey, is_show_slide,
    do_slider_verify, account_login
)

# 仅测试滑块验证码识别
result = login_with_password("dummy_user", "dummy_pwd")
# 脚本会自动处理完整流程，滑块失败不会影响账号安全
```

## 核心流程详解

完整登录流程如下图所示：

```
初始化 Session
     ↓
getRankey ──→ 获取 rankey (加密密钥) 和 requestId
     ↓
isShowSlide ──→ 检查是否需要滑动验证码
     ↓              ↓
  需要滑块        不需要滑块
     ↓              ↓
getSlidingVerifyCode
     ↓
OpenCV 计算偏移量 x_ratio
     ↓
checkSlidingVerifyCode ──→ 验证滑块，获取 checkCode
     ↓
accountLogin ──→ 携带滑块 token 和 checkCode 进行密码登录
     ↓
   完成
```

### 步骤 1：初始化 Session

```python
session.get(f"{BASE_URL}/", timeout=15)
```
访问当当网首页，获取必要的 Cookie，为后续请求做准备。

### 步骤 2：获取 rankey

调用 `getRankey` 接口获取加密密钥 `rankey` 和请求标识 `requestId`，后续所有请求的签名都需要使用 `rankey`。

同时生成 `permanent_id` 并写入 Cookie。

### 步骤 3：检查是否需要滑块

调用 `isShowSlide` 判断当前账号是否需要滑动验证码。返回值 `showSlide` 为 `"1"` 时表示需要滑块。

### 步骤 4：滑块验证码处理

如果需要滑块，自动执行：

1. **获取滑块数据**：`getSlidingVerifyCode` 返回背景图、滑块图、y 坐标、token、加密密钥
2. **计算偏移量**：使用 OpenCV 对背景图和滑块图进行图像分析
3. **提交验证**：将计算得到的 x/y 坐标加密后提交给 `checkSlidingVerifyCode`

详细原理见 [滑块验证码识别原理](#滑块验证码识别原理) 章节。

### 步骤 5：密码登录

调用 `accountLogin` 接口，携带：

- 用户名（明文）
- 密码（AES 加密）
- 滑块 token（如有）
- 滑块验证返回的 checkCode（如有）

## API 接口说明

### getRankey

获取加密密钥和请求 ID。

```http
POST https://login.dangdang.com/api/customer/loginapi/getRankey
Content-Type: application/x-www-form-urlencoded

t=1700000000000&ct=pc&permanent_id=...&requestId=
```

**响应示例**：

```json
{
  "errorCode": "0",
  "rankey": "abc123...",
  "requestId": "req_xxx"
}
```

### isShowSlide

检查是否需要滑动验证码（带签名）。

### getSlidingVerifyCode

获取滑块验证码图片数据，返回：

| 字段 | 说明 |
|------|------|
| `bgImg` | 带缺口的背景图 URL |
| `slideImg` | 滑块图 URL |
| `y` | 滑块在背景图中的 y 坐标 (比例值) |
| `token` | 滑块会话 token |
| `encryptKey` | 坐标加密密钥 |

### checkSlidingVerifyCode

提交滑块验证结果。

| 参数 | 说明 |
|------|------|
| `verifyToken` | 滑块 token |
| `point_json` | x/y 坐标经 AES 加密后的密文 |
| `slide_cost_time` | 模拟滑动耗时 (毫秒) |

### accountLogin

密码登录接口，密码需使用固定密钥加密。

## 签名算法

所有接口（除 `getRankey`）的请求参数都需要附带 `sign` 字段。签名生成步骤如下：

### 步骤 1：参数排序

除 `sign` 本身外，所有参数按 key 的字母序升序排列：

```python
keys = sorted(k for k in params if k != "sign")
```

### 步骤 2：构建查询字符串

```
k1=v1&k2=v2&k3=v3...
```

### 步骤 3：URL 解码

对查询字符串进行 `urllib.parse.unquote` 解码，确保特殊字符不被编码。

### 步骤 4：MD5 哈希

```python
md5_hash = hashlib.md5(query_string.encode()).hexdigest()
```

### 步骤 5：AES-128-CBC 加密

使用 `rankey` 作为密钥，固定 IV `0102030405060708`，对 MD5 值进行 AES-128-CBC 加密：

```python
cipher = AES.new(rankey_bytes, AES.MODE_CBC, IV)
encrypted = cipher.encrypt(pad(md5_hash.encode(), AES.block_size))
sign = base64(encrypted)
```

### 完整代码

```python
def generate_sign(params: dict, rankey: str) -> str:
    keys = sorted(k for k in params if k != "sign")
    qs = "&".join(f"{k}={params[k]}" for k in keys)
    qs = urllib.parse.unquote(qs)
    md5_hash = hashlib.md5(qs.encode()).hexdigest()
    return aes_encrypt(md5_hash, rankey)
```

## 滑块验证码识别原理

### 图像获取

当当网的滑动验证码提供两种图片：

- **背景图 (bgImg)**：带矩形缺口的完整图片
- **滑块图 (slideImg)**：可移动的滑块图片

### OpenCV 处理流程

```
背景图 ──→ 灰度化 ──→ Canny 边缘检测 ──┐
                                      ├──→ 模板匹配 (TM_CCOEFF_NORMED) ──→ 计算偏移比例
滑块图 ──→ 灰度化 ──→ Canny 边缘检测 ──┘
```

#### 1. 灰度化

将彩色图片转换为灰度图，减少计算量：

```python
bg_gray = cv2.cvtColor(bg, cv2.COLOR_BGR2GRAY)
slide_gray = cv2.cvtColor(slide, cv2.COLOR_BGR2GRAY)
```

#### 2. Canny 边缘检测

提取图像中的边缘信息，消除颜色和纹理的干扰：

```python
bg_canny = cv2.Canny(bg_gray, 50, 150)
slide_canny = cv2.Canny(slide_gray, 50, 150)
```

#### 3. 模板匹配

以滑块图的边缘图为模板，在背景图的边缘图上滑动匹配：

```python
result = cv2.matchTemplate(bg_canny, slide_canny, cv2.TM_CCOEFF_NORMED)
_, max_val, _, max_loc = cv2.minMaxLoc(result)
```

`max_loc[0]` 即为滑块左上角在背景图中的 x 坐标。

#### 4. 计算偏移比例

```python
x_ratio = match_x / bg_width
```

最终提交到服务器的 `x` 值是比例值（0~1），对应前端 JS 中 `t.left / 350` 的计算结果。

### 优势

- **无需机器学习模型**，纯计算机视觉算法
- **不依赖特定图片样式**，Canny 边缘对缺口的形状具有普适性
- **计算速度快**，单次匹配仅需毫秒级

## 常见问题

### OpenCV 安装失败

```bash
# macOS
brew install opencv
pip3 install opencv-python-headless

# Ubuntu/Debian
sudo apt-get install python3-opencv
pip3 install opencv-python-headless

# Windows
pip3 install opencv-python-headless
```

### pycryptodome 安装失败

```bash
pip3 install pycryptodome
# 或使用纯 Python 版本
pip3 install pycryptodomex
```

### 滑块验证失败率较高

可能原因和解决方案：

1. **网络延迟**：检查网络连接，适当增加请求超时时间
2. **图片下载失败**：检查图片 URL 是否可访问
3. **Canny 阈值不合适**：可尝试调整 `cv2.Canny()` 的阈值参数
4. **当当网更新验证码策略**：验证码识别逻辑可能需要相应更新

### 登录提示"账号或密码错误"

- 确认账号密码正确
- 注意部分账号可能需要额外的短信验证码（当前脚本未支持）
- 频繁登录可能触发风控策略

## 免责声明

本项目仅用于**学习和研究目的**，不得用于：

- 非法获取他人账号信息
- 批量登录、撞库等违反网站规定的行为
- 任何违反中华人民共和国法律法规的活动

使用本软件所产生的任何法律责任由使用者自行承担。请遵守网站的服务条款。

---

## 参考资源

- [当当网登录页面](https://login.dangdang.com/)
- [OpenCV 模板匹配文档](https://docs.opencv.org/master/d4/dc6/tutorial_py_template_matching.html)
- [PyCryptodome 文档](https://pycryptodome.readthedocs.io/)
