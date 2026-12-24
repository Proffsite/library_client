import React, { useState, useEffect, useCallback } from 'react';
import { Box, IconButton, Typography, Stack } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

export interface Slide {
  id: number;
  imageUrl: string;
  title: string;
  description?: string;
}

interface ImageCarouselProps {
  slides: Slide[];
  autoPlayInterval?: number;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  slides,
  autoPlayInterval = 5000,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  useEffect(() => {
    if (!autoPlayInterval || isPaused || slides.length <= 1) return;

    const timer = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(timer);
  }, [autoPlayInterval, isPaused, nextSlide, slides.length]);

  if (!slides || slides.length === 0) return null;

  return (
    <Box
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: 900,
        mx: 'auto',
        overflow: 'hidden',
        borderRadius: 4,
        boxShadow: 4,
        bgcolor: '#1b4332',
        '&:hover .carousel-nav-btn': {
          opacity: 1,
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          transition: 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)',
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {slides.map((slide) => (
          <Box
            key={slide.id}
            sx={{
              width: '100%',
              flexShrink: 0,
              position: 'relative',
              height: { xs: 360, sm: 440 },
            }}
          >
            <Box
              component="img"
              src={slide.imageUrl}
              alt={slide.title}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />

            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, transparent 80%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                alignItems: 'center',
                textAlign: 'center',
                p: { xs: 3, sm: 5 },
                pb: { xs: 7, sm: 8 },
                color: 'common.white',
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  mb: 1.5,
                  fontSize: { xs: '1.5rem', sm: '2rem' },
                  textShadow: '0px 2px 8px rgba(0,0,0,0.95)',
                }}
              >
                {slide.title}
              </Typography>

              {slide.description && (
                <Typography
                  variant="body1"
                  sx={{
                    color: 'grey.100',
                    maxWidth: 650,
                    fontSize: { xs: '1rem', sm: '1.125rem' },
                    lineHeight: 1.5,
                    textShadow: '0px 1px 4px rgba(0,0,0,0.95)',
                  }}
                >
                  {slide.description}
                </Typography>
              )}
            </Box>
          </Box>
        ))}
      </Box>

      {slides.length > 1 && (
        <>
          <IconButton
            className="carousel-nav-btn"
            onClick={prevSlide}
            aria-label="Предыдущий слайд"
            sx={{
              position: 'absolute',
              top: '50%',
              left: 16,
              transform: 'translateY(-50%)',
              bgcolor: 'rgba(255, 255, 255, 0.85)',
              color: '#1b4332',
              boxShadow: 2,
              opacity: { xs: 1, sm: 0 },
              transition: 'opacity 0.2s, background-color 0.2s',
              '&:hover': { bgcolor: 'common.white' },
            }}
          >
            <ChevronLeftIcon fontSize="medium" />
          </IconButton>

          <IconButton
            className="carousel-nav-btn"
            onClick={nextSlide}
            aria-label="Следующий слайд"
            sx={{
              position: 'absolute',
              top: '50%',
              right: 16,
              transform: 'translateY(-50%)',
              bgcolor: 'rgba(255, 255, 255, 0.85)',
              color: '#1b4332',
              boxShadow: 2,
              opacity: { xs: 1, sm: 0 },
              transition: 'opacity 0.2s, background-color 0.2s',
              '&:hover': { bgcolor: 'common.white' },
            }}
          >
            <ChevronRightIcon fontSize="medium" />
          </IconButton>

          <Stack
            direction="row"
            spacing={1}
            sx={{
              position: 'absolute',
              bottom: 16,
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            {slides.map((_, index) => {
              const isActive = currentIndex === index;
              return (
                <Box
                  key={index}
                  component="button"
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Перейти к слайду ${index + 1}`}
                  sx={{
                    height: 10,
                    width: isActive ? 32 : 10,
                    borderRadius: 5,
                    border: 'none',
                    p: 0,
                    cursor: 'pointer',
                    bgcolor: isActive ? '#52b788' : 'rgba(255, 255, 255, 0.6)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: isActive ? '#52b788' : 'common.white',
                    },
                  }}
                />
              );
            })}
          </Stack>
        </>
      )}
    </Box>
  );
};