class EatSmartError(Exception):
    pass


class AuthError(EatSmartError):
    pass


class NotFoundError(EatSmartError):
    pass


class ValidationError(EatSmartError):
    pass

