// src/PageContainer.jsx
import React from 'react';
import Container from '@mui/material/Container';

export default function PageContainer({ children }) {
  return (
    <Container maxWidth="md">
      {/* SADECE children'ı JSX olarak bas */}
      {children}
    </Container>
  );
}
