package klu.repositery;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import klu.model.Jobs;


@Repository
public interface JobsRepositiory extends JpaRepository<Jobs, Long>{

}
