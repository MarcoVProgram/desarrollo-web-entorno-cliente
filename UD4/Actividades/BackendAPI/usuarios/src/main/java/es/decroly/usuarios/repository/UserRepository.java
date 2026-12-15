package es.decroly.usuarios.repository;

import es.decroly.usuarios.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface UserRepository extends JpaRepository<User,Long> {
    boolean existsByUsername(String username);
    @Query(
            "SELECT u FROM User u " +
            "WHERE LOWER(u.firstName) LIKE LOWER(CONCAT('%', :text, '%')) " +
            "OR LOWER(u.lastName)  LIKE LOWER(CONCAT('%', :text, '%')) " +
            "OR LOWER(u.username)  LIKE LOWER(CONCAT('%', :text, '%'))"
    )
    Page<User> searchByText(String text, Pageable pageable);
}
