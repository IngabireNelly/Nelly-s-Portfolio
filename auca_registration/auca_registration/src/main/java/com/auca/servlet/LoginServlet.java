package com.auca.servlet;

import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import javax.servlet.annotation.*;

@WebServlet("/login")
public class LoginServlet extends HttpServlet {
    
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        // Get parameters from form
        String username = request.getParameter("username");
        String password = request.getParameter("password");
        
        response.setContentType("text/html");
        PrintWriter out = response.getWriter();
        
        out.println("<!DOCTYPE html>");
        out.println("<html>");
        out.println("<head>");
        out.println("<title>Login Result</title>");
        out.println("<style>");
        out.println("body { font-family: Arial, sans-serif; padding: 50px; }");
        out.println(".message { padding: 20px; border-radius: 5px; margin: 20px 0; }");
        out.println(".weak { background-color: #ffcccc; color: #cc0000; }");
        out.println(".success { background-color: #ccffcc; color: #006600; }");
        out.println("</style>");
        out.println("</head>");
        out.println("<body>");
        
        // Check password length
        if (password != null && password.length() < 8) {
            out.println("<div class='message weak'>");
            out.println("<h2>Hello " + username + ", your password is weak. Try a strong one.</h2>");
            out.println("</div>");
        } else {
            out.println("<div class='message success'>");
            out.println("<h2>Welcome " + username + "!</h2>");
            out.println("</div>");
        }
        
        out.println("<a href='login.html'>Back to Login</a>");
        out.println("</body>");
        out.println("</html>");
    }
}
