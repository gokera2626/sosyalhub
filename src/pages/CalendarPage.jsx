
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { usePostsStore } from '@/store/postsStore';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Filter,
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
  Youtube
} from 'lucide-react';

const platformIcons = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube
};

const platformColors = {
  instagram: 'bg-gradient-to-r from-purple-500 to-pink-500',
  twitter: 'bg-blue-500',
  facebook: 'bg-blue-600',
  linkedin: 'bg-blue-700',
  youtube: 'bg-red-600'
};

function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [view, setView] = useState('month');
  const { posts } = usePostsStore();
  const { toast } = useToast();

  const scheduledPosts = posts.filter(post => post.status === 'scheduled');

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getPostsForDate = (date) => {
    if (!date) return [];
    
    return scheduledPosts.filter(post => {
      const postDate = new Date(post.scheduledDate);
      return postDate.toDateString() === date.toDateString() &&
             (selectedPlatform === 'all' || post.platforms.includes(selectedPlatform));
    });
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const handlePostClick = (post) => {
    toast({
      title: 'Post Detayları',
      description: `${post.content.substring(0, 50)}... - ${new Date(post.scheduledDate).toLocaleString('tr-TR')}`
    });
  };

  const handleViewChange = (newView) => {
    toast({
      title: '🚧 Bu özellik henüz hazır değil',
      description: `${newView} görünümü yakında eklenecek! 🚀`
    });
  };

  const days = getDaysInMonth(currentDate);
  const monthNames = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];
  const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

  return (
    <>
      <Helmet>
        <title>Takvim - SocialHub</title>
        <meta name="description" content="Zamanlanmış postlarınızı takvim görünümünde inceleyin ve yönetin." />
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold">İçerik Takvimi</h1>
            <p className="text-muted-foreground mt-2">
              Zamanlanmış postlarınızı görüntüleyin ve yönetin
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tüm Platformlar</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="twitter">Twitter</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="linkedin">LinkedIn</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={view} onValueChange={handleViewChange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">Ay</SelectItem>
                <SelectItem value="week">Hafta</SelectItem>
                <SelectItem value="day">Gün</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <CalendarIcon className="w-5 h-5" />
                  <span>
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </span>
                </CardTitle>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => navigateMonth(-1)}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={goToToday}
                    className="px-4"
                  >
                    Bugün
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => navigateMonth(1)}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map((day) => (
                  <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => {
                  const postsForDay = day ? getPostsForDate(day) : [];
                  const isToday = day && day.toDateString() === new Date().toDateString();
                  const isPastDate = day && day < new Date().setHours(0, 0, 0, 0);
                  
                  return (
                    <div
                      key={index}
                      className={`min-h-[100px] p-2 border rounded-lg ${
                        day ? 'bg-background hover:bg-accent/50 transition-colors' : 'bg-muted/30'
                      } ${isToday ? 'ring-2 ring-primary' : ''}`}
                    >
                      {day && (
                        <>
                          <div className={`text-sm font-medium mb-2 ${
                            isPastDate ? 'text-muted-foreground' : ''
                          } ${isToday ? 'text-primary font-bold' : ''}`}>
                            {day.getDate()}
                          </div>
                          
                          <div className="space-y-1">
                            {postsForDay.slice(0, 3).map((post) => (
                              <div
                                key={post.id}
                                onClick={() => handlePostClick(post)}
                                className="text-xs p-1 rounded cursor-pointer hover:opacity-80 transition-opacity"
                                style={{
                                  backgroundColor: platformColors[post.platforms[0]] || '#6b7280'
                                }}
                              >
                                <div className="text-white truncate">
                                  {post.content.substring(0, 20)}...
                                </div>
                                <div className="text-white/80 text-[10px]">
                                  {new Date(post.scheduledDate).toLocaleTimeString('tr-TR', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </div>
                              </div>
                            ))}
                            
                            {postsForDay.length > 3 && (
                              <div className="text-xs text-muted-foreground text-center">
                                +{postsForDay.length - 3} daha
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Platform Renkleri</CardTitle>
              <CardDescription>
                Her platform farklı renkle gösterilir
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                {Object.entries(platformIcons).map(([platform, Icon]) => (
                  <div key={platform} className="flex items-center space-x-2">
                    <div className={`w-4 h-4 rounded ${platformColors[platform]}`} />
                    <Icon className="w-4 h-4" />
                    <span className="text-sm capitalize">{platform}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
}

export default CalendarPage;
