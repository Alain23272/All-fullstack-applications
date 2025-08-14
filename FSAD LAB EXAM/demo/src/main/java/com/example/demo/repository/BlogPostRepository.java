package com.example.demo.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.BlogPost;

public interface BlogPostRepository extends JpaRepository<BlogPost, Long> {}
