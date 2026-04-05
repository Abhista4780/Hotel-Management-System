package com.example.backend.service;

import com.example.backend.dto.request.BookingRequest;
import com.example.backend.entity.Booking;
import com.example.backend.entity.Guest;
import com.example.backend.entity.Room;
import com.example.backend.repository.BookingRepository;
import com.example.backend.repository.GuestRepository;
import com.example.backend.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private GuestRepository guestRepository;
    
    @Autowired
    private RoomRepository roomRepository;
    
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
    
    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }
    
    public List<Booking> getBookingsByGuest(Long guestId) {
        Guest guest = guestRepository.findById(guestId)
            .orElseThrow(() -> new RuntimeException("Guest not found with id: " + guestId));
        return bookingRepository.findByGuest(guest);
    }
    
    public List<Booking> getBookingsByRoom(Long roomId) {
        Room room = roomRepository.findById(roomId)
            .orElseThrow(() -> new RuntimeException("Room not found with id: " + roomId));
        return bookingRepository.findByRoom(room);
    }
    
    public List<Booking> getBookingsByStatus(Booking.BookingStatus status) {
        return bookingRepository.findByStatus(status);
    }
    
    public Booking createBooking(BookingRequest request) {
        // Validate dates
        if (request.getCheckInDate().isAfter(request.getCheckOutDate())) {
            throw new RuntimeException("Check-in date must be before check-out date");
        }
        
        if (request.getCheckInDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Check-in date cannot be in the past");
        }
        
        // Get guest and room
        Guest guest = guestRepository.findById(request.getGuestId())
            .orElseThrow(() -> new RuntimeException("Guest not found with id: " + request.getGuestId()));
        
        Room room = roomRepository.findById(request.getRoomId())
            .orElseThrow(() -> new RuntimeException("Room not found with id: " + request.getRoomId()));
        
        // Check room availability
        if (room.getStatus() != Room.RoomStatus.AVAILABLE) {
            throw new RuntimeException("Room is not available for booking");
        }
        
        // Check for conflicting bookings
        List<Booking> conflictingBookings = bookingRepository.findConflictingBookings(
            room, request.getCheckInDate(), request.getCheckOutDate());
        
        if (!conflictingBookings.isEmpty()) {
            throw new RuntimeException("Room is already booked for the selected dates");
        }
        
        // Check occupancy
        if (request.getNumberOfGuests() > room.getMaxOccupancy()) {
            throw new RuntimeException("Number of guests exceeds room capacity");
        }
        
        // Calculate total amount
        long numberOfNights = ChronoUnit.DAYS.between(request.getCheckInDate(), request.getCheckOutDate());
        double totalAmount = numberOfNights * room.getPrice();
        
        // Create booking
        Booking booking = new Booking(
            guest,
            room,
            request.getCheckInDate(),
            request.getCheckOutDate(),
            request.getNumberOfGuests(),
            request.getSpecialRequests()
        );
        
        booking.setTotalAmount(totalAmount);
        
        // Update room status to reserved
        room.setStatus(Room.RoomStatus.RESERVED);
        roomRepository.save(room);
        
        return bookingRepository.save(booking);
    }
    
    public Booking updateBookingStatus(Long id, Booking.BookingStatus status) {
        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
        
        Booking.BookingStatus oldStatus = booking.getStatus();
        booking.setStatus(status);
        
        // Update room status based on booking status
        Room room = booking.getRoom();
        switch (status) {
            case CHECKED_IN:
                room.setStatus(Room.RoomStatus.OCCUPIED);
                break;
            case CHECKED_OUT:
            case CANCELLED:
                room.setStatus(Room.RoomStatus.AVAILABLE);
                break;
            case CONFIRMED:
                if (oldStatus == Booking.BookingStatus.CANCELLED) {
                    room.setStatus(Room.RoomStatus.RESERVED);
                }
                break;
        }
        
        roomRepository.save(room);
        return bookingRepository.save(booking);
    }
    
    public void deleteBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
        
        // Make room available again
        Room room = booking.getRoom();
        room.setStatus(Room.RoomStatus.AVAILABLE);
        roomRepository.save(room);
        
        bookingRepository.deleteById(id);
    }
}