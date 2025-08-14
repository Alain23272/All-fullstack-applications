package klu.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import klu.model.User;
import klu.model.usersManager;


@RestController
@RequestMapping("/users")
@CrossOrigin(origins="http://localhost:5173/")
public class UserController {
	
	@Autowired
	usersManager UM;
	
	@PostMapping("/signup")
	public String signup(@RequestBody User U) {
		return UM.addUser(U);
	}
	
	@GetMapping("/forgotpassword/{email}")
	public String forgotPassword(@PathVariable("email") String emailid) {
		return UM.recoverPassword(emailid);
	}
	
	
	@GetMapping("/allusers")
	public List<User> getAllUsers()
	{
		return UM.getAllUsers();
	}
	
	@PostMapping("/SignIn")
	public String signIn(@RequestBody User U)
	{
		return UM.validateCredentials(U.getEmail(), U.getPassword());
	}
	
	@PostMapping("/getfullname")
	public String getFullname(@RequestBody Map<String , String> data) {
		return UM.getFullname(data.get("csrid"));
	}
	
	
}