import React from 'react';
import { Box, Typography } from '@mui/material';

const Approvals: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Approvals
      </Typography>
      <Typography color="text.secondary">
        Approvals content will go here
      </Typography>
    </Box>
  );
};

export default Approvals;