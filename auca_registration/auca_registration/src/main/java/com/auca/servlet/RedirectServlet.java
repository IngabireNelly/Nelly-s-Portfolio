package com.auca.servlet;

import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import javax.servlet.annotation.*;

@WebServlet("/redirect")
public class RedirectServlet extends HttpServlet {
    
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        // Get the search query from the form
        String query = request.getParameter("query");
        
        // If query is empty, set a default
        if (query == null || query.trim().isEmpty()) {
            query = "Java Servlets";
        }
        
        // Redirect to Google with the search query
        String googleUrl = "https://www.google.com/search?q=" + query;
        response.sendRedirect(googleUrl);
    }
}
