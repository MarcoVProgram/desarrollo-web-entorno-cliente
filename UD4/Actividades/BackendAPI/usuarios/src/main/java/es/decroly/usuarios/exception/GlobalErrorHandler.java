package es.decroly.usuarios.exception;

import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.core.PropertyReferenceException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.LinkedHashMap;
import java.util.Map;

@Order(Ordered.HIGHEST_PRECEDENCE)
@RestControllerAdvice
public class GlobalErrorHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ProblemDetail handleMethodArgumentNotValidException(MethodArgumentNotValidException ex) {
        ProblemDetail problem = makeProblemDetail("Datos no Validos", HttpStatus.BAD_REQUEST,
                "Hay datos no validos en la peticion");
        Map<String, String> errors = new LinkedHashMap<>();
        for (FieldError error : ex.getBindingResult().getFieldErrors()) {
            errors.put(error.getField(), error.getDefaultMessage());
        }
        problem.setProperty("errores", errors);
        return problem;
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ProblemDetail handleDataIntegrityViolationException(DataIntegrityViolationException ex) {
        return makeProblemDetail("Integridad de datos protegida", HttpStatus.CONFLICT,
                "Se ha intentando modificar una entidad que afecta a otras entidades");
    }

    @ExceptionHandler(PropertyReferenceException.class)
    public ProblemDetail handlePropertyReferenceException(PropertyReferenceException ex) {
        return makeProblemDetail("Referencia de propiedad no valida", HttpStatus.BAD_REQUEST, "Se ha intentado aplicar algo en base a " +
                "una propiedad que no existe");
    }

    @ExceptionHandler(BadInputException.class)
    public ProblemDetail handleBadInputException(BadInputException ex) {
        return makeProblemDetail("Datos Incorrectos", HttpStatus.BAD_REQUEST, ex.getMessage());
    }

    @ExceptionHandler(NotFoundException.class)
    public ProblemDetail handleItemNotFoundException(NotFoundException ex) {
        return makeProblemDetail("Usuario no encontrado", HttpStatus.NOT_FOUND, ex.getMessage());
    }

    @ExceptionHandler(ConflictException.class)
    public ProblemDetail handleItemConflictException(ConflictException ex) {
        return makeProblemDetail("Conflicto encontrado", HttpStatus.CONFLICT, ex.getMessage());
    }

    private ProblemDetail makeProblemDetail(String title, HttpStatus status, String message) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
                status, message
        );
        problem.setTitle(title);
        return problem;
    }
}
