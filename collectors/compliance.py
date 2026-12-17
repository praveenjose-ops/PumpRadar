CAPTCHA_GATED = ("ongc_portal", "hpcl_portal", "sail_portal", "iocl_portal", "state_nic")


def captcha_in_html(html: str) -> bool:
    return "captcha" in html.lower()
