package com.example.demo.model;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.repository.BlogPostRepository;

import java.util.List;

@Service
public class BlogPostService {

    @Autowired
    private BlogPostRepository repository;

    public BlogPost savePost(BlogPost post) {
        return repository.save(post);
    }

    public List<BlogPost> getAllPosts() {
        return repository.findAll();
    }
}
