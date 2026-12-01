package es.unirioja.paw.minitwitter.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import es.unirioja.paw.minitwitter.jpa.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Long> {
}
