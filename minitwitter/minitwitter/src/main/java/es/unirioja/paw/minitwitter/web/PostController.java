package es.unirioja.paw.minitwitter.web;

import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import es.unirioja.paw.minitwitter.jpa.PostEntity;
import es.unirioja.paw.minitwitter.repository.PostRepository;
import es.unirioja.paw.minitwitter.repository.UserRepository;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public List<PostEntity> getPosts() {
        return postRepository.findAll();
    }

    @GetMapping("/{id}")
    public PostEntity getPost(@PathVariable("id") Long id) {
        Optional<PostEntity> post = postRepository.findById(id);
        if (post.isEmpty()) {
            throw new NoSuchElementException("POST " + id + " NO ENCONTRADO");
        } else {
            return post.get();
        }
    }

    @PostMapping
    public PostEntity createPost(@RequestBody PostEntity post) {
        if (post.getUserId() == null || !userRepository.existsById(post.getUserId())) {
            throw new IllegalArgumentException("User " + post.getUserId() + " does not exist");
        }
        return postRepository.save(post);
    }

    @PutMapping("/{id}")
    public PostEntity updatePost(@PathVariable("id") Long id, @RequestBody PostEntity updated) {
        Optional<PostEntity> existing = postRepository.findById(id);
        if (existing.isEmpty()) {
            throw new NoSuchElementException("Post " + id + " not found");
        }
        if (!id.equals(updated.getId())) {
            throw new IllegalArgumentException("id " + updated.getId() + " does not match requested " + id);
        }
        if (updated.getUserId() == null || !userRepository.existsById(updated.getUserId())) {
            throw new IllegalArgumentException("User " + updated.getUserId() + " does not exist");
        }
        return postRepository.save(updated);
    }

    @PatchMapping("/{id}")
    public PostEntity patchPost(@PathVariable("id") Long id, @RequestBody PostEntity partial) {
        Optional<PostEntity> existing = postRepository.findById(id);
        if (existing.isEmpty()) {
            throw new NoSuchElementException("Post " + id + " not found");
        }

        PostEntity post = existing.get();

        if (partial.getTitle() != null) {
            post.setTitle(partial.getTitle());
        }
        if (partial.getBody() != null) {
            post.setBody(partial.getBody());
        }
        if (partial.getUserId() != null) {
            if (!userRepository.existsById(partial.getUserId())) {
                throw new IllegalArgumentException("User " + partial.getUserId() + " does not exist");
            }
            post.setUserId(partial.getUserId());
        }

        return postRepository.save(partial);

    }

    @DeleteMapping("/{id}")
    public boolean deletePost(@PathVariable("id") Long id) {
        Optional<PostEntity> existing = postRepository.findById(id);
        if (existing.isEmpty()) {
            throw new NoSuchElementException("Post " + id + " not found");
        }
        postRepository.delete(existing.get());
        return true;
    }

    @GetMapping("/{id}/comments")
    public List<Map<String, Object>> getComments(@PathVariable("id") Long id) {
        //Lista de comentarios de un post falseada para simplificar.
        if (!postRepository.existsById(id)) {
            throw new NoSuchElementException("Post " + id + " not found");
        }
        return List.of(
                Map.of(
                        "id", 1,
                        "name", "MiniTwitter Support",
                        "email", "noreply@minitwitter.local",
                        "body", "En esta demostración no hay comentarios persistentes, pero la llamada funciona correctamente."
                )
        );
    }
}
