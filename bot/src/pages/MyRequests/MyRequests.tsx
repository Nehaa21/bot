import React from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  Add as AddIcon,
  ArrowForward as ArrowForwardIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material';
import { CertificationRequest } from '../../types';

const MyRequests: React.FC = () => {
  const recentRequests: CertificationRequest[] = [
    { id: 'BOT-1770126320813', botName: 'skill bot', type: 'N/A', owner: 'New Bot', date: 'N/A', status: 'pending' },
    { id: 'BOT-1770124057916', botName: 'OC Patient Member Auth', type: 'N/A', owner: 'New Bot', date: 'N/A', status: 'pending' },
    { id: 'BOT-1170122308881', botName: 'Wellmed Prior Auth (Amelia)', type: 'N/A', owner: 'New Bot', date: 'N/A', status: 'pending' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        Ready to Certify Your Bot?
      </Typography>

      <Card sx={{ mb: 4, backgroundColor: '#f8f9fa' }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            Start a new certification request by clicking the button below.
          </Typography>
          
          <Stack direction="row" spacing={2} alignItems="center">
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              size="large"
              sx={{ borderRadius: 2 }}
            >
              Create New Request
            </Button>
            
            <IconButton color="primary" sx={{ bgcolor: 'primary.light', color: 'white' }}>
              <ArrowForwardIcon />
            </IconButton>
            
            <Typography variant="body2" color="text.secondary">
              To create bot certification request, user will click in create new request
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Recent Requests
        </Typography>
        
        <Button variant="text" color="primary">
          View All
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={2}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Bot Name</strong></TableCell>
              <TableCell><strong>Type</strong></TableCell>
              <TableCell><strong>Owner</strong></TableCell>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {recentRequests.map((request) => (
              <TableRow key={request.id} hover>
                <TableCell>
                  <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                    {request.id}
                  </Typography>
                </TableCell>
                <TableCell>{request.botName}</TableCell>
                <TableCell>
                  <Chip 
                    label={request.type} 
                    size="small" 
                    variant="outlined"
                    sx={{ minWidth: 60 }}
                  />
                </TableCell>
                <TableCell>{request.owner}</TableCell>
                <TableCell>{request.date}</TableCell>
                <TableCell>
                  <Button
                    variant="text"
                    size="small"
                    startIcon={<VisibilityIcon fontSize="small" />}
                    color="primary"
                  >
                    Track
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default MyRequests;