package es.unirioja.paw.minitwitter.web;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import es.unirioja.paw.minitwitter.jpa.UserEntity;
import es.unirioja.paw.minitwitter.repository.UserRepository;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    private List<UserEntity> obtenerUsuarios() {
        return userRepository.findAll();
    }

    @PostMapping
    private UserEntity crearUsuario(@RequestBody UserEntity user) {
        return userRepository.save(user);
    }

    @GetMapping("/id")
    private UserEntity obtenerUsuario(@PathVariable("id") Long id) {
        Optional<UserEntity> user = userRepository.findById(id);
        if (user.isEmpty()) {
            throw new NoSuchElementException("User " + id + " not found");
        }
        return user.get();

    }

}
