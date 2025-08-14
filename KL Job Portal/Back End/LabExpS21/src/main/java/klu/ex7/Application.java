package klu.ex7;


import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;


@Controller
public class Application {
	

	@GetMapping("/demo")
	@ResponseBody
	public int function1() {
		return 10;
	}
	@GetMapping("/demo1")
	@ResponseBody
	public double function2() {
		return 10.69;
	}
	
	@GetMapping("/demo2") 
	public String function3() {
		return "First.html";
	}
	
	
	@GetMapping("/demo3") 
	@ResponseBody
	public String function4() {
		String uni= "KLEF";
		
		return "I study at "+uni;
	}
	
	
	List<Users> l = new ArrayList<>(); 
	  
	  @PostMapping("/demo9")
	  @ResponseBody
	  public String function9(@RequestBody Users users) {
	    l.add(users);
	    return "User Added to the List Successfully";
	  }
	  
	  @GetMapping("/demo9")
	  @ResponseBody
	  public List<Users> fun10() {
	    return l;
	  }
	
	

}
