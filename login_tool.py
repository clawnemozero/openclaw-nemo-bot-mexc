
import requests
import json

def login(email, password, api_key):
    """
    Thực hiện đăng nhập bằng email và mật khẩu thông qua Google Identity Toolkit API.

    Args:
        email (str): Địa chỉ email để đăng nhập.
        password (str): Mật khẩu để đăng nhập.
        api_key (str): Khóa API cho Google Identity Toolkit.

    Returns:
        dict: Phản hồi JSON từ API nếu thành công, hoặc None nếu có lỗi.
    """
    url = f"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key={api_key}"

    headers = {
        "accept": "*/*",
        "accept-language": "vi,en-US;q=0.9,en;q=0.8",
        "content-type": "application/json",
        "origin": "https://global.botpro.world",
        "priority": "u=1, i",
        "sec-ch-ua": '"Chromium";v="146", "Not-A.Brand";v="24", "Google Chrome";v="146"',
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": '"Windows"',
        "sec-fetch-dest": "empty",
        "sec-fetch-mode": "cors",
        "sec-fetch-site": "cross-site",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
        "x-browser-channel": "stable",
        "x-browser-copyright": "Copyright 2026 Google LLC. All Rights reserved.",
        "x-browser-validation": "OsQr7VAWzRcWhg0pyQAkUi0ayRw=",
        "x-browser-year": "2026",
        "x-client-data": "CJO2yQEIorbJAQipncoBCNjaygEIlqHLAQiFoM0BGL2pygEYv6nKARjRp88BGOexzwE=",
        "x-client-version": "Chrome/JsCore/10.14.1/FirebaseCore-web",
        "x-firebase-gmpid": "1:1073587198504:web:227059cce53c0a8b3bb31d"
    }

    payload = {
        "returnSecureToken": True,
        "email": email,
        "password": password,
        "clientType": "CLIENT_TYPE_WEB"
    }

    try:
        response = requests.post(url, headers=headers, data=json.dumps(payload))
        response.raise_for_status()  # Nâng ngoại lệ cho các mã trạng thái lỗi (4xx hoặc 5xx)
        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Lỗi khi gửi yêu cầu đăng nhập: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print(f"Phản hồi lỗi: {e.response.text}")
        return None


def get_wallet_info(id_token):
    """
    Lấy thông tin ví của người dùng.

    Args:
        id_token (str): ID Token nhận được sau khi đăng nhập thành công.

    Returns:
        dict: Phản hồi JSON từ API nếu thành công, hoặc None nếu có lỗi.
    """
    url = "https://api.botpro.world/mexc/wallet"

    headers = {
        "sec-ch-ua-platform": '"Windows"',
        "authorization": f"Bearer {id_token}",
        "Referer": "https://global.botpro.world/",
        "sec-ch-ua": '"Chromium";v="146", "Not-A.Brand";v="24", "Google Chrome";v="146"',
        "sec-ch-ua-mobile": "?0",
        "request-id": "1ce7a0f7-9d91-4d28-b648-7b0bebc848a6", # Có thể cần tạo dynamic nếu API yêu cầu
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
        "accept": "application/json",
        "content-type": "application/json"
    }

    try:
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Lỗi khi gửi yêu cầu lấy ví: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print(f"Phản hồi lỗi: {e.response.text}")
        return None

if __name__ == "__main__":

    # Thay thế bằng thông tin đăng nhập thực tế của bạn
    MY_EMAIL = "mexc-kien@gmail.com"
    MY_PASSWORD = "UPJiRMwWRx"
    MY_API_KEY = "AIzaSyCMFB1SWwH1SKE8BEu6fUOgj9sqnlyr-zY" # Lấy từ URL curl

    print("Đang cố gắng đăng nhập...")
    login_result = login(MY_EMAIL, MY_PASSWORD, MY_API_KEY)

    if login_result:
        print("\nĐăng nhập thành công!")
        id_token = login_result.get("idToken")
        print("ID Token (token bảo mật):", id_token)
        print("Refresh Token:", login_result.get("refreshToken"))

        print("\nĐang lấy thông tin ví...")
        wallet_info = get_wallet_info(id_token)

        if wallet_info:
            print("\nThông tin ví:")
            print(json.dumps(wallet_info, indent=4))
        else:
            print("\nKhông thể lấy thông tin ví.")
    else:
        print("\nĐăng nhập thất bại.")
