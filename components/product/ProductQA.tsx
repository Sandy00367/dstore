'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MessageCircle, ThumbsUp, Search, ChevronDown } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

interface Question {
  id: string;
  question: string;
  answer: string | null;
  askedBy: string;
  askedAt: string;
  answeredBy?: string;
  answeredAt?: string;
  helpful: number;
  isHelpful?: boolean;
}

interface ProductQAProps {
  productId: number;
}

export function ProductQA({ productId }: ProductQAProps) {
  const { addToast } = useStore();
  const [showAskQuestion, setShowAskQuestion] = useState(false);
  const [questionText, setQuestionText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock Q&A data
  const [questions] = useState<Question[]>([
    {
      id: '1',
      question: 'Is this product compatible with my device?',
      answer: 'Yes! This product is compatible with most modern devices. It works with iOS 12+, Android 8+, and Windows 10+. Please check the specifications tab for detailed compatibility information.',
      askedBy: 'John D.',
      askedAt: '2026-06-10',
      answeredBy: 'SDStore Team',
      answeredAt: '2026-06-10',
      helpful: 24,
    },
    {
      id: '2',
      question: 'What is the warranty period?',
      answer: 'This product comes with a 2-year manufacturer warranty covering defects in materials and workmanship. Extended warranty options are available at checkout.',
      askedBy: 'Sarah M.',
      askedAt: '2026-06-12',
      answeredBy: 'SDStore Team',
      answeredAt: '2026-06-12',
      helpful: 18,
    },
    {
      id: '3',
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 5-7 business days. Express shipping (2-3 days) is available at checkout. You\'ll receive tracking information once your order ships.',
      askedBy: 'Mike R.',
      askedAt: '2026-06-14',
      answeredBy: 'SDStore Team',
      answeredAt: '2026-06-14',
      helpful: 15,
    },
    {
      id: '4',
      question: 'Can I return this if it doesn\'t meet my expectations?',
      answer: 'Yes! We offer a 30-day return policy. Items must be unused and in original packaging. Returns are free and easy - just visit your Orders page to initiate a return.',
      askedBy: 'Lisa K.',
      askedAt: '2026-06-15',
      answeredBy: 'SDStore Team',
      answeredAt: '2026-06-15',
      helpful: 31,
    },
    {
      id: '5',
      question: 'What colors are available?',
      answer: null,
      askedBy: 'David W.',
      askedAt: '2026-06-16',
      helpful: 5,
    },
  ]);

  const filteredQuestions = searchQuery
    ? questions.filter(q => 
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (q.answer && q.answer.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : questions;

  const handleAskQuestion = async () => {
    if (!questionText.trim()) {
      addToast('Please enter your question', 'error');
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    
    addToast('Question submitted! We\'ll answer it soon.', 'success');
    setQuestionText('');
    setShowAskQuestion(false);
  };

  const handleMarkHelpful = (id: string) => {
    addToast('Thanks for your feedback!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
              Questions & Answers
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {questions.length} questions about this product
            </p>
          </div>
        </div>
        <Button onClick={() => setShowAskQuestion(!showAskQuestion)}>
          Ask a Question
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search questions and answers..."
          className="w-full pl-12 pr-4 py-3 border-2 border-neutral-300 dark:border-neutral-600 rounded-xl focus:border-primary-500 focus:outline-none dark:bg-neutral-900 dark:text-white"
        />
      </div>

      {/* Ask Question Form */}
      {showAskQuestion && (
        <Card className="border-2 border-primary-500 animate-scale-in">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">
              Ask Your Question
            </h3>
            <textarea
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="What would you like to know about this product?"
              rows={4}
              className="w-full px-4 py-3 border-2 border-neutral-300 dark:border-neutral-600 rounded-lg focus:border-primary-500 focus:outline-none dark:bg-neutral-900 dark:text-white resize-none mb-4"
            />
            <div className="flex gap-3">
              <Button onClick={handleAskQuestion} disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Question'}
              </Button>
              <Button variant="outline" onClick={() => setShowAskQuestion(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Questions List */}
      {filteredQuestions.length > 0 ? (
        <div className="space-y-4">
          {filteredQuestions.map((qa) => (
            <Card key={qa.id} className="border-2 border-neutral-200 dark:border-neutral-700">
              <CardContent className="p-6">
                {/* Question */}
                <div className="mb-4">
                  <div className="flex items-start gap-3 mb-2">
                    <MessageCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">
                        Q: {qa.question}
                      </h3>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        Asked by {qa.askedBy} on {new Date(qa.askedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Answer */}
                {qa.answer ? (
                  <div className="ml-8 pl-6 border-l-2 border-primary-500">
                    <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-4 mb-3">
                      <p className="text-sm font-semibold text-primary-700 dark:text-primary-400 mb-2">
                        Answer from {qa.answeredBy}
                      </p>
                      <p className="text-neutral-700 dark:text-neutral-300">
                        {qa.answer}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <button
                        onClick={() => handleMarkHelpful(qa.id)}
                        className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 transition-colors"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>Helpful ({qa.helpful})</span>
                      </button>
                      <span className="text-neutral-400">
                        • Answered {new Date(qa.answeredAt!).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="ml-8 pl-6 border-l-2 border-neutral-300 dark:border-neutral-600">
                    <div className="bg-neutral-100 dark:bg-neutral-800 rounded-lg p-4">
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 italic">
                        This question hasn't been answered yet. Our team will respond soon!
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-2 border-neutral-200 dark:border-neutral-700">
          <CardContent className="p-12 text-center">
            <MessageCircle className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
              No Questions Found
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              No questions match your search. Try a different search term or be the first to ask!
            </p>
            <Button onClick={() => {
              setSearchQuery('');
              setShowAskQuestion(true);
            }}>
              Ask the First Question
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
