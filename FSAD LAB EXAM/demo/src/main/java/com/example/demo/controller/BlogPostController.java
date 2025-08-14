package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.model.BlogPost;
import com.example.demo.model.BlogPostService;

import java.util.List;

@RestController
@RequestMapping("/api/blog")
public class BlogPostController {

    @Autowired
    private BlogPostService service;

    @PostMapping
    public BlogPost createPost(@RequestBody BlogPost post) {
        return service.savePost(post);
    }

    @GetMapping
    public List<BlogPost> getAllPosts() {
        return service.getAllPosts();
    }
}
