package com.mocake.controller;

import com.mocake.entity.Cake;
import com.mocake.service.CakeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/cakes")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class CakeController {
    private final CakeService cakeService;

    @GetMapping
    public ResponseEntity<List<Cake>> getAllCakes(
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Long themeId,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String all) {
        List<Cake> cakes;
        if (categoryId != null) {
            cakes = cakeService.searchCakesByCategory(categoryId, keyword != null ? keyword : "");
        } else if (themeId != null) {
            cakes = cakeService.searchCakesByTheme(themeId, keyword != null ? keyword : "");
        } else if (keyword != null) {
            cakes = cakeService.searchCakes(keyword);
        } else if (all != null && (all.equals("true") || all.equals("1"))) {
            // Return all cakes including non-available ones (for admin)
            cakes = cakeService.getAllCakes();
        } else {
            // Return only available cakes (for public)
            cakes = cakeService.getAvailableCakes();
        }
        return ResponseEntity.ok(cakes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Cake> getCakeById(@PathVariable Long id) {
        Optional<Cake> cake = cakeService.getCakeById(id);
        return cake.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Cake>> getCakesByCategory(@PathVariable Long categoryId) {
        List<Cake> cakes = cakeService.getCakesByCategory(categoryId);
        return ResponseEntity.ok(cakes);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Cake>> searchCakes(@RequestParam String keyword) {
        List<Cake> cakes = cakeService.searchCakes(keyword);
        return ResponseEntity.ok(cakes);
    }
}
