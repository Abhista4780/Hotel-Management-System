package com.example.backend.controller;

import com.example.backend.config.ApiRoutes;
import com.example.backend.dto.request.GuestRequest;
import com.example.backend.dto.response.ApiResponse;
import com.example.backend.entity.Guest;
import com.example.backend.service.GuestService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping(ApiRoutes.GUESTS)
@CrossOrigin(origins = "*")
public class GuestController {
    
    @Autowired
    private GuestService guestService;
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<Guest>>> getAllGuests() {
        try {
            List<Guest> guests = guestService.getAllGuests();
            return ResponseEntity.ok(ApiResponse.success("Guests retrieved successfully", guests));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Error retrieving guests: " + e.getMessage()));
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Guest>> getGuestById(@PathVariable Long id) {
        try {
            Optional<Guest> guest = guestService.getGuestById(id);
            if (guest.isPresent()) {
                return ResponseEntity.ok(ApiResponse.success("Guest found", guest.get()));
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error("Guest not found with id: " + id));
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Error retrieving guest: " + e.getMessage()));
        }
    }
    
    @GetMapping("/email/{email}")
    public ResponseEntity<ApiResponse<Guest>> getGuestByEmail(@PathVariable String email) {
        try {
            Optional<Guest> guest = guestService.getGuestByEmail(email);
            if (guest.isPresent()) {
                return ResponseEntity.ok(ApiResponse.success("Guest found", guest.get()));
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error("Guest not found with email: " + email));
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Error retrieving guest: " + e.getMessage()));
        }
    }
    
    @PostMapping
    public ResponseEntity<ApiResponse<Guest>> createGuest(@Valid @RequestBody GuestRequest request) {
        try {
            Guest guest = guestService.createGuest(request);
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Guest created successfully", guest));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Error creating guest: " + e.getMessage()));
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Guest>> updateGuest(@PathVariable Long id, 
                                                         @Valid @RequestBody GuestRequest request) {
        try {
            Guest guest = guestService.updateGuest(id, request);
            return ResponseEntity.ok(ApiResponse.success("Guest updated successfully", guest));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Error updating guest: " + e.getMessage()));
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteGuest(@PathVariable Long id) {
        try {
            guestService.deleteGuest(id);
            return ResponseEntity.ok(ApiResponse.success("Guest deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Error deleting guest: " + e.getMessage()));
        }
    }
}