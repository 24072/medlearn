const { OpenAI } = require('openai');
const ChatHistory = require('../models/ChatHistory');
const User = require('../models/User');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Ask AI medical question
exports.askQuestion = async (req, res) => {
  try {
    const { question, conversationId } = req.body;
    const userId = req.user.id;

    if (!question || question.trim().length === 0) {
      return res.status(400).json({ message: 'Question cannot be empty' });
    }

    // System prompt for medical context
    const systemPrompt = `You are a knowledgeable medical education assistant. 
    Provide accurate, evidence-based information about medical topics. 
    Always encourage users to consult with licensed healthcare professionals for personal medical advice.
    Be conversational but professional.`;

    // Get conversation history if provided
    let messages = [{ role: 'system', content: systemPrompt }];
    
    if (conversationId) {
      const history = await ChatHistory.findById(conversationId);
      if (history && history.userId.toString() === userId) {
        messages = [
          { role: 'system', content: systemPrompt },
          ...history.messages.map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        ];
      }
    }

    // Add current question
    messages.push({ role: 'user', content: question });

    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages,
      temperature: 0.7,
      max_tokens: 1000
    });

    const answer = response.choices[0].message.content;

    // Save to chat history
    let chatHistory;
    if (conversationId) {
      chatHistory = await ChatHistory.findById(conversationId);
      if (!chatHistory) {
        chatHistory = new ChatHistory({
          userId,
          title: question.substring(0, 50) + '...',
          messages: []
        });
      }
    } else {
      chatHistory = new ChatHistory({
        userId,
        title: question.substring(0, 50) + '...',
        messages: []
      });
    }

    chatHistory.messages.push({
      role: 'user',
      content: question,
      timestamp: new Date()
    });

    chatHistory.messages.push({
      role: 'assistant',
      content: answer,
      timestamp: new Date()
    });

    chatHistory.updatedAt = new Date();
    await chatHistory.save();

    res.json({
      success: true,
      conversationId: chatHistory._id,
      question,
      answer,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ 
      message: 'Error processing question', 
      error: error.message 
    });
  }
};

// Get chat history
exports.getChatHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;

    const conversations = await ChatHistory.find({ userId })
      .select('_id title messages updatedAt')
      .sort({ updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await ChatHistory.countDocuments({ userId });

    res.json({
      success: true,
      count: conversations.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      conversations
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching chat history', error: error.message });
  }
};

// Get single conversation
exports.getConversation = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user.id;

    const conversation = await ChatHistory.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    if (conversation.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to view this conversation' });
    }

    res.json({
      success: true,
      conversation
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching conversation', error: error.message });
  }
};

// Delete conversation
exports.deleteConversation = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user.id;

    const conversation = await ChatHistory.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    if (conversation.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this conversation' });
    }

    await ChatHistory.findByIdAndDelete(conversationId);

    res.json({
      success: true,
      message: 'Conversation deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting conversation', error: error.message });
  }
};

// Clear all conversations (user)
exports.clearAllConversations = async (req, res) => {
  try {
    const userId = req.user.id;

    await ChatHistory.deleteMany({ userId });

    res.json({
      success: true,
      message: 'All conversations cleared successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Error clearing conversations', error: error.message });
  }
};

// Get popular medical topics (admin analytics)
exports.getPopularTopics = async (req, res) => {
  try {
    const limit = req.query.limit || 10;

    // Get most common question patterns
    const topics = await ChatHistory.aggregate([
      { $unwind: '$messages' },
      {
        $match: {
          'messages.role': 'user'
        }
      },
      {
        $group: {
          _id: {
            $substr: ['$messages.content', 0, 30]
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: limit }
    ]);

    res.json({
      success: true,
      count: topics.length,
      topics
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching popular topics', error: error.message });
  }
};
