import React from 'react';
import {
  Box,
  Typography,
  Avatar,
  Paper,
  CircularProgress,
  Fade,
} from '@mui/material';
import { AutoAwesome, Person } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const ChatInterface = ({ messages, isGenerating }) => {
  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
      {messages.map((message, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <Box
            display="flex"
            gap={2}
            sx={{
              flexDirection: message.type === 'user' ? 'row-reverse' : 'row',
              alignItems: 'flex-start',
            }}
          >
            <Avatar
              sx={{
                bgcolor: message.type === 'user' ? 'primary.main' : 'secondary.main',
                width: 36,
                height: 36,
              }}
            >
              {message.type === 'user' ? <Person /> : <AutoAwesome />}
            </Avatar>
            
            <Paper
              elevation={1}
              sx={{
                p: 2,
                maxWidth: '70%',
                bgcolor: message.type === 'user' ? 'primary.light' : 'grey.100',
                color: message.type === 'user' ? 'white' : 'text.primary',
              }}
            >
              <Typography variant="body1" sx={{ mb: 1 }}>
                {message.content}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  opacity: 0.7,
                  fontSize: '0.75rem',
                }}
              >
                {format(message.timestamp, 'HH:mm')}
              </Typography>
            </Paper>
          </Box>
        </motion.div>
      ))}
      
      {isGenerating && (
        <Fade in={isGenerating}>
          <Box display="flex" gap={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'secondary.main', width: 36, height: 36 }}>
              <AutoAwesome />
            </Avatar>
            <Paper elevation={1} sx={{ p: 2, bgcolor: 'grey.100' }}>
              <Box display="flex" alignItems="center" gap={1}>
                <CircularProgress size={16} />
                <Typography variant="body2" color="text.secondary">
                  AI is thinking...
                </Typography>
              </Box>
            </Paper>
          </Box>
        </Fade>
      )}
    </Box>
  );
};

export default ChatInterface;