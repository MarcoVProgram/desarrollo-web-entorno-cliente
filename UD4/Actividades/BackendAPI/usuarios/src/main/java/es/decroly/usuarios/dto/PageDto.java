package es.decroly.usuarios.dto;

import java.util.List;

public record PageDto<UserOutputDto>(
        int page,
        int per_page,
        Long total,
        int total_pages,
        List<UserOutputDto> results
) {
}
