package es.decroly.usuarios.service;

import es.decroly.usuarios.dto.PageDto;
import es.decroly.usuarios.dto.UserInputDto;
import es.decroly.usuarios.dto.UserOutputDto;
import org.springframework.data.domain.Pageable;

public interface UserService {
    PageDto getAllUsers(String text, Pageable pageable);
    UserOutputDto findById(Long id);
    UserOutputDto postUser(UserInputDto userInputDto);
    UserOutputDto putUser(Long id, UserInputDto userInputDto);
    void deleteUser(Long id);
}
