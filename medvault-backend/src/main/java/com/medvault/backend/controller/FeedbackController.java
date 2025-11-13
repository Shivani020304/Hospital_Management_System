package com.medvault.backend.controller;

import com.medvault.backend.dto.FeedbackDTO;
import com.medvault.backend.dto.DoctorReviewDTO;
import com.medvault.backend.entity.Feedback;
import com.medvault.backend.service.FeedbackService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class FeedbackController {
    
    private final FeedbackService feedbackService;
    
    @PostMapping("/submit")
    public ResponseEntity<?> submitFeedback(
            @RequestHeader("User-Id") Long patientId,
            @RequestBody FeedbackDTO feedbackDTO) {
        try {
            Feedback feedback = feedbackService.submitFeedback(patientId, feedbackDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(feedback);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Feedback>> getPatientFeedback(@PathVariable Long patientId) {
        List<Feedback> feedbackList = feedbackService.getPatientFeedback(patientId);
        return ResponseEntity.ok(feedbackList);
    }
    
    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Feedback>> getDoctorFeedback(@PathVariable Long doctorId) {
        List<Feedback> feedbackList = feedbackService.getDoctorFeedback(doctorId);
        return ResponseEntity.ok(feedbackList);
    }

    @GetMapping("/doctor/{doctorId}/reviews")
    public ResponseEntity<List<DoctorReviewDTO>> getDoctorReviewsWithPatientNames(@PathVariable Long doctorId) {
        List<DoctorReviewDTO> reviews = feedbackService.getDoctorReviewsWithPatientNames(doctorId);
        return ResponseEntity.ok(reviews);
    }
    
    @GetMapping("/doctor/{doctorId}/average")
    public ResponseEntity<Double> getDoctorAverageRating(@PathVariable Long doctorId) {
        Double average = feedbackService.getDoctorAverageRating(doctorId);
        return ResponseEntity.ok(average);
    }
}