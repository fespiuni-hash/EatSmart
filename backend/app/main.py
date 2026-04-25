from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.core.exceptions import AuthError, NotFoundError, ValidationError
from app.db import Base, get_engine
from app.models import food, meal_entry, meal_item, user  # noqa: F401
from app.routers.auth import router as auth_router
from app.routers.dashboard import router as dashboard_router
from app.routers.meals import router as meals_router
from app.routers.users import router as users_router


def create_app(*, init_db: bool = True) -> FastAPI:
    app = FastAPI(title=settings.app_name)

    @app.on_event("startup")
    def _startup() -> None:
        if init_db:
            Base.metadata.create_all(bind=get_engine())

    @app.exception_handler(ValidationError)
    def _validation_error_handler(request: Request, exc: ValidationError) -> JSONResponse:
        return JSONResponse(status_code=400, content={"detail": str(exc)})

    @app.exception_handler(AuthError)
    def _auth_error_handler(request: Request, exc: AuthError) -> JSONResponse:
        return JSONResponse(status_code=401, content={"detail": str(exc)})

    @app.exception_handler(NotFoundError)
    def _not_found_error_handler(request: Request, exc: NotFoundError) -> JSONResponse:
        return JSONResponse(status_code=404, content={"detail": str(exc)})

    app.include_router(auth_router)
    app.include_router(users_router)
    app.include_router(meals_router)
    app.include_router(dashboard_router)

    return app


app = create_app()

