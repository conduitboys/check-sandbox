import errno, socket, time

# Each address family on its own: create_connection reports only the last error.
def connect(name, host, port, family, label):
    start = time.monotonic()
    try:
        address = socket.getaddrinfo(host, port, family, socket.SOCK_STREAM)[0][4]
        with socket.socket(family, socket.SOCK_STREAM) as s:
            s.settimeout(10)
            s.connect(address)
            said = f"open, server said {s.recv(8)[:3]!r}"
    except OSError as e:
        said = f"{type(e).__name__} {errno.errorcode.get(e.errno, e.errno)}"
    print(f"port 25 check: {name} {port} {label} {said} after {time.monotonic() - start:.0f}s")

connect("submission server", "smtp.gmail.com", 587, socket.AF_INET, "IPv4")
connect("submission server", "smtp.gmail.com", 25, socket.AF_INET, "IPv4")
connect("mail relay", "aspmx.l.google.com", 25, socket.AF_INET, "IPv4")
connect("mail relay", "aspmx.l.google.com", 25, socket.AF_INET6, "IPv6")
