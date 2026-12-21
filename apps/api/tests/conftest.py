import os

# Settings require a Clerk key. Tests never call Clerk (the client fixture fakes sign-in), so any
# value works; setdefault keeps a key from the environment if there is one.
os.environ.setdefault("CLERK_SECRET_KEY", "sk_test_unused")
