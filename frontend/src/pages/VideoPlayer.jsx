import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { mockVideos, mockComments } from '../data/mockData';
import { Eye, Heart, ChevronLeft, ChevronRight, ThumbsUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Card } from '../components/ui/card';

const VideoPlayer = () => {
  const { id } = useParams();
  const { language, user } = useApp();
  const t = translations[language];
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [showCommentBox, setShowCommentBox] = useState(false);

  useEffect(() => {
    const foundVideo = mockVideos.find(v => v.id === id);
    setVideo(foundVideo);
    setComments(mockComments.filter(c => c.videoId === id));
  }, [id]);

  if (!video) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">{language === 'id' ? 'Video tidak ditemukan' : 'Video not found'}</p>
      </div>
    );
  }

  const title = language === 'id' ? video.title : video.titleEn;
  const description = language === 'id' ? video.description : video.descriptionEn;

  const currentIndex = mockVideos.findIndex(v => v.id === id);
  const previousVideo = currentIndex > 0 ? mockVideos[currentIndex - 1] : null;
  const nextVideo = currentIndex < mockVideos.length - 1 ? mockVideos[currentIndex + 1] : null;

  const handlePostComment = () => {
    if (newComment.trim() && user) {
      const comment = {
        id: Date.now().toString(),
        videoId: id,
        username: user.username,
        avatar: user.avatar,
        comment: newComment,
        commentEn: newComment,
        timestamp: language === 'id' ? 'Baru saja' : 'Just now',
        timestampEn: 'Just now',
        likes: 0,
      };
      setComments([comment, ...comments]);
      setNewComment('');
      setShowCommentBox(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Video Player */}
      <Card className="overflow-hidden bg-black">
        <div className="aspect-video">
          <iframe
            src={video.embedUrl}
            title={title}
            className="w-full h-full"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        </div>
      </Card>

      {/* Video Info */}
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">{title}</h1>
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              <span>{video.views.toLocaleString()} {t.views}</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              <span>{video.likes.toLocaleString()}</span>
            </div>
            <span className="bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 px-3 py-1 rounded-full">
              {video.category}
            </span>
            {video.episode && (
              <span className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                {t.episode} {video.episode}
              </span>
            )}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3">
          {previousVideo && (
            <Link to={`/watch/${previousVideo.id}`} className="flex-1">
              <Button variant="outline" className="w-full">
                <ChevronLeft className="h-4 w-4 mr-2" />
                {t.previous}
              </Button>
            </Link>
          )}
          {nextVideo && (
            <Link to={`/watch/${nextVideo.id}`} className="flex-1">
              <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
                {t.next}
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          )}
        </div>

        {/* Description */}
        <Card className="p-4 bg-gray-50 dark:bg-gray-800/50">
          <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">{t.description}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
        </Card>
      </div>

      {/* Comments Section */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          {comments.length} {t.comments}
        </h3>

        {/* Add Comment */}
        {user ? (
          <div className="space-y-3">
            {!showCommentBox ? (
              <div
                onClick={() => setShowCommentBox(true)}
                className="w-full p-3 border rounded-lg cursor-text text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700"
              >
                {t.addComment}
              </div>
            ) : (
              <div className="space-y-3">
                <Textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder={t.addComment}
                  className="min-h-[100px] bg-white dark:bg-gray-800"
                  autoFocus
                />
                <div className="flex gap-2 justify-end">
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setShowCommentBox(false);
                      setNewComment('');
                    }}
                  >
                    {t.cancel}
                  </Button>
                  <Button
                    onClick={handlePostComment}
                    disabled={!newComment.trim()}
                    className="bg-cyan-500 hover:bg-cyan-600 text-white"
                  >
                    {t.postComment}
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <Card className="p-4 bg-gray-50 dark:bg-gray-800/50">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {language === 'id'
                ? 'Anda harus masuk untuk menambahkan komentar'
                : 'You must be logged in to add comments'}
            </p>
          </Card>
        )}

        {/* Comments List */}
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <Avatar>
                <AvatarImage src={comment.avatar} alt={comment.username} />
                <AvatarFallback>{comment.username.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm text-gray-900 dark:text-gray-100">
                    {comment.username}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {language === 'id' ? comment.timestamp : comment.timestampEn}
                  </span>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                  {language === 'id' ? comment.comment : comment.commentEn}
                </p>
                <Button variant="ghost" size="sm" className="h-8 px-2">
                  <ThumbsUp className="h-3 w-3 mr-1" />
                  {comment.likes}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;