package es.unirioja.paw.minitwitter.web;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "forward:/index.html";
    }
    @GetMapping("/vue")
    public String vue() {
        return "forward:/index-vue.html";
    }
}