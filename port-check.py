import socket, struct

def connect(name, host, port, ask=None):
    try:
        with socket.create_connection((host, port), 10) as s:
            if ask:
                s.sendall(ask)
            print(f"port check: {name} {port} open, server said {s.recv(8)[:3]!r}")
    except OSError as e:
        print(f"port check: {name} {port} {type(e).__name__}")

connect("postgres", "hh-pgsql-public.ebi.ac.uk", 5432, struct.pack("!ii", 8, 80877103))
connect("mysql", "ensembldb.ensembl.org", 3306)
connect("mail submission", "smtp.gmail.com", 587)
connect("mail relay", "aspmx.l.google.com", 25)
