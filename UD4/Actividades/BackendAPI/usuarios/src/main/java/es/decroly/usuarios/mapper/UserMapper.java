package es.decroly.usuarios.mapper;

import es.decroly.usuarios.dto.PageDto;
import es.decroly.usuarios.dto.UserOutputDto;
import es.decroly.usuarios.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;
import org.springframework.data.domain.Page;

import java.util.List;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.ERROR)
public interface UserMapper {
    @Mapping(source = "firstName", target = "first_name")
    @Mapping(source = "lastName", target = "last_name")
    UserOutputDto toOutput(User user);
    List<UserOutputDto> toOutput(List<User> users);

    default PageDto toOutput(Page<User> page) {
        return new PageDto<>(
                // Se añade 1 para no empezar en pagina 0
                page.getNumber() + 1,
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages(),
                toOutput(page.getContent())
        );
    }
}
