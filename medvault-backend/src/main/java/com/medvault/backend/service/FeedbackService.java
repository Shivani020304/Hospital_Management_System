package com.medvault.backend.service;

import com.medvault.backend.dto.FeedbackDTO;
import com.medvault.backend.entity.Feedback;
import com.medvault.backend.repository.FeedbackRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FeedbackService {
    
    private final FeedbackRepository feedbackRepository;
    
    public Feedback submitFeedback(Long patientId, FeedbackDTO feedbackDTO) {
        // Check if feedback already exists for this appointment
        if (feedbackRepository.existsByAppointmentId(feedbackDTO.getAppointmentId())) {
            throw new RuntimeException("Feedback already submitted for this appointment");
        }
        
        // Validate rating
        if (feedbackDTO.getRating() < 1 || feedbackDTO.getRating() > 5) {
            throw new RuntimeException("Rating must be between 1 and 5");
        }
        
        Feedback feedback = new Feedback();
        feedback.setAppointmentId(feedbackDTO.getAppointmentId());
        feedback.setPatientId(patientId);
        feedback.setDoctorId(feedbackDTO.getDoctorId());
        feedback.setRating(feedbackDTO.getRating());
        feedback.setComment(feedbackDTO.getComment());
        
        return feedbackRepository.save(feedback);
    }
    
    public List<Feedback> getPatientFeedback(Long patientId) {
        return feedbackRepository.findByPatientId(patientId);
    }
    
    public List<Feedback> getDoctorFeedback(Long doctorId) {
        return feedbackRepository.findByDoctorId(doctorId);
    }
    
    public Double getDoctorAverageRating(Long doctorId) {
        List<Feedback> feedbackList = feedbackRepository.findByDoctorId(doctorId);
        if (feedbackList.isEmpty()) {
            return 0.0;
        }
        return feedbackList.stream()
                .mapToInt(Feedback::getRating)
                .average()
                .orElse(0.0);
    }
}