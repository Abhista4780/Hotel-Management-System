package com.example.backend.repository;

import com.example.backend.entity.Booking;
import com.example.backend.entity.Guest;
import com.example.backend.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    
    List<Booking> findByGuest(Guest guest);
    
    List<Booking> findByRoom(Room room);
    
    List<Booking> findByStatus(Booking.BookingStatus status);
    
    @Query("SELECT b FROM Booking b WHERE b.checkInDate <= :date AND b.checkOutDate >= :date")
    List<Booking> findBookingsForDate(@Param("date") LocalDate date);
    
    @Query("SELECT b FROM Booking b WHERE b.room = :room AND " +
           "((b.checkInDate <= :checkOut AND b.checkOutDate >= :checkIn)) AND " +
           "b.status IN ('CONFIRMED', 'CHECKED_IN')")
    List<Booking> findConflictingBookings(@Param("room") Room room, 
                                        @Param("checkIn") LocalDate checkIn, 
                                        @Param("checkOut") LocalDate checkOut);
}