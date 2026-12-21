from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel

from app.core.errors import AppError, ErrorCode, register_error_handlers
from app.core.errors.codes import ERRORS

app = FastAPI()
register_error_handlers(app)


class Body(BaseModel):
    name: str


@app.get("/app-error")
def app_error() -> None:
    raise AppError(ErrorCode.USER_NOT_FOUND)


@app.post("/validate")
def validate(body: Body) -> None:
    pass


@app.get("/crash")
def crash() -> None:
    raise RuntimeError("secret detail")


client = TestClient(app, raise_server_exceptions=False)


def test_app_error_uses_its_status_and_code() -> None:
    response = client.get("/app-error")
    assert response.status_code == 404
    assert response.json() == {
        "error": {"code": "user_not_found", "message": "User not found", "fields": None}
    }


def test_validation_error_lists_fields() -> None:
    response = client.post("/validate", json={})
    assert response.status_code == 422
    error = response.json()["error"]
    assert error["code"] == "validation_error"
    assert error["fields"][0]["field"] == "name"


def test_unknown_route_and_wrong_method() -> None:
    assert client.get("/nope").json()["error"]["code"] == "not_found"
    response = client.post("/app-error")
    assert response.status_code == 405
    assert response.json()["error"]["code"] == "method_not_allowed"


def test_crash_hides_details() -> None:
    response = client.get("/crash")
    assert response.status_code == 500
    assert response.json()["error"]["code"] == "internal_error"
    assert "secret" not in response.text


def test_every_code_has_a_status_and_message() -> None:
    assert set(ERRORS) == set(ErrorCode)
