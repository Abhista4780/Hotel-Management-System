package com.example.backend.service;

import com.example.backend.dto.request.GuestRequest;
import com.example.backend.entity.Guest;
import com.example.backend.repository.GuestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class GuestService {
    
    @Autowired
    private GuestRepository guestRepository;
    
    public List<Guest> getAllGuests() {
        return guestRepository.findAll();
    }
    
    public Optional<Guest> getGuestById(Long id) {
        return guestRepository.findById(id);
    }
    
    public Optional<Guest> getGuestByEmail(String email) {
        return guestRepository.findByEmail(email);
    }
    
    public Guest createGuest(GuestRequest request) {
        // Check if email already exists
        if (guestRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Guest with this email already exists");
        }
        
        // Check if phone number already exists
        if (guestRepository.existsByPhoneNumber(request.getPhoneNumber())) {
            throw new RuntimeException("Guest with this phone number already exists");
        }
        
        Guest guest = new Guest(
            request.getFirstName(),
            request.getLastName(),
            request.getEmail(),
            request.getPhoneNumber(),
            request.getIdProof(),
            request.getAddress()
        );
        
        return guestRepository.save(guest);
    }
    
    public Guest updateGuest(Long id, GuestRequest request) {
        Guest guest = guestRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Guest not found with id: " + id));
        
        // Check if email is being changed and if new email already exists
        if (!guest.getEmail().equals(request.getEmail()) && 
            guestRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Guest with this email already exists");
        }
        
        // Check if phone number is being changed and if new phone number already exists
        if (!guest.getPhoneNumber().equals(request.getPhoneNumber()) && 
            guestRepository.existsByPhoneNumber(request.getPhoneNumber())) {
            throw new RuntimeException("Guest with this phone number already exists");
        }
        
        guest.setFirstName(request.getFirstName());
        guest.setLastName(request.getLastName());
        guest.setEmail(request.getEmail());
        guest.setPhoneNumber(request.getPhoneNumber());
        guest.setIdProof(request.getIdProof());
        guest.setAddress(request.getAddress());
        
        return guestRepository.save(guest);
    }
    
    public void deleteGuest(Long id) {
        if (!guestRepository.existsById(id)) {
            throw new RuntimeException("Guest not found with id: " + id);
        }
        guestRepository.deleteById(id);
    }
}