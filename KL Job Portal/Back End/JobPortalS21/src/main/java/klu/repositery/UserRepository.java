package klu.repositery;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import klu.model.User;

@Repository
public interface UserRepository extends JpaRepository<User , String> {

	@Query("SELECT COUNT(u) FROM User u WHERE u.email = :email")
	int validateEmail(@Param("email") String email);

	@Query("select count(U) from User U where U.email=:email and U.password=:password")
	  public int validateCredentials(@Param("email") String email, @Param("password") String password);
}