package klu.model;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.google.gson.GsonBuilder;

import klu.repositery.MenusRepository;
import klu.repositery.UserRepository;

@Service
public class MenusManager {
	
	@Autowired
	MenusRepository MR;
	
	@Autowired
	JwtManager JWT;
	
	@Autowired
	UserRepository UR;
	
	 public String getMenus() {
		    List<String> menulist = new ArrayList<String>();
		    for(Menus M : MR.findAll())
		      menulist.add(new GsonBuilder().create().toJson(M));
		    return menulist.toString();
		    }
	 
	 public String getMenusByRole(String token) {
		    String email = JWT.validateToken(token);
		    if(email.equals("401"))
		      return "401::Invalid Token";
		    User U = UR.findById(email).get();
		    List<Menus> menuList = MR.findByRole(U.getRole());
		    
		    return new GsonBuilder().create().toJson(menuList).toString();
		  }
}
