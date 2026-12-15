package es.decroly.usuarios.service;

import es.decroly.usuarios.dto.PageDto;
import es.decroly.usuarios.dto.UserInputDto;
import es.decroly.usuarios.dto.UserOutputDto;
import es.decroly.usuarios.exception.ConflictException;
import es.decroly.usuarios.exception.NotFoundException;
import es.decroly.usuarios.mapper.UserMapper;
import es.decroly.usuarios.model.User;
import es.decroly.usuarios.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserServiceJpa implements UserService{
    private final UserRepository userRepository;
    private final UserMapper mapper;

    @Override
    public PageDto getAllUsers(String text, Pageable pageable) {
        if (text == null) {
            return mapper.toOutput(userRepository.findAll(pageable));
        }
        return mapper.toOutput(userRepository.searchByText(text, pageable));
    }

    @Override
    public UserOutputDto findById(Long id) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new NotFoundException("Usuario con ID no encontrado: " + id);
        }
        return mapper.toOutput(user);
    }

    @Override
    public UserOutputDto postUser(UserInputDto userInputDto) {
        User postUser = new User();
        if (userRepository.existsByUsername(userInputDto.username())) {
            throw new ConflictException("El username con el usuario existente: " + userInputDto.username());
        }
        return getUserOutputDto(userInputDto, postUser);
    }

    @Override
    public UserOutputDto putUser(Long id, UserInputDto userInputDto) {
        User putUser = userRepository.findById(id).orElse(null);
        if (putUser == null) {
            throw new NotFoundException("Usuario con ID no encontrado: " + id);
        }
        if (!userInputDto.username().equalsIgnoreCase(putUser.getUsername()) && userRepository.existsByUsername(userInputDto.username())) {
            throw new ConflictException("El username con el usuario existente: " + putUser.getUsername());
        }
        return getUserOutputDto(userInputDto, putUser);
    }

    private UserOutputDto getUserOutputDto(UserInputDto input, User placeholder) {
        placeholder.setFirstName(input.first_name());
        placeholder.setLastName(input.last_name());
        placeholder.setUsername(input.username());
        placeholder.setEmail(input.email());
        if (input.image() != null) {
            placeholder.setImage(input.image());
        }
        placeholder.setPassword(input.password());
        return mapper.toOutput(userRepository.save(placeholder));
    }

    @Override
    public void deleteUser(Long id) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new NotFoundException("Usuario con ID no encontrado: " + id);
        }
        userRepository.delete(user);
    }
}
