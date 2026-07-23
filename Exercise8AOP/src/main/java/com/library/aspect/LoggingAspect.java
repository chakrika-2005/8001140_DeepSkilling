package com.library.aspect;

import org.aspectj.lang.JoinPoint;

public class LoggingAspect {

    // Before method execution
    public void beforeAdvice(JoinPoint joinPoint) {
        System.out.println("Logging BEFORE method: " + joinPoint.getSignature().getName());
    }

    // After method execution
    public void afterAdvice(JoinPoint joinPoint) {
        System.out.println("Logging AFTER method: " + joinPoint.getSignature().getName());
    }
}