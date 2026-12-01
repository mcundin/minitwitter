package es.unirioja.paw.minitwitter.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import es.unirioja.paw.minitwitter.jpa.PostEntity;

public interface PostRepository extends JpaRepository<PostEntity, Long> {
}
