import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { usePostsStore } from '@/store/postsStore';
import { 
  Search,
  Grid3X3,
  List,
  Edit,
  Trash2,
  Copy,
  BarChart3,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  FileText,
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
  Youtube,
  MoreHorizontal,
  Filter,
  Loader2
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const platformIcons = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube
};

const statusConfig = {
  scheduled: {
    label: 'Zamanlanmış',
    icon: Clock,
    color: 'text-blue-600 bg-blue-100'
  },
  published: {
    label: 'Yayınlanmış',
    icon: CheckCircle,
    color: 'text-green-600 bg-green-100'
  },
  failed: {
    label: 'Başarısız',
    icon: XCircle,
    color: 'text-red-600 bg-red-100'
  },
  draft: {
    label: 'Taslak',
    icon: FileText,
    color: 'text-gray-600 bg-gray-100'
  }
};

function PostCard({ post, viewMode }) {
  const { deletePost, isLoading: isDeleting } = usePostsStore();
  const { toast } = useToast();
  const statusInfo = statusConfig[post.status] || statusConfig.draft;
  const StatusIcon = statusInfo.icon;

  const handleEdit = () => {
    toast({
      title: '🚧 Bu özellik henüz hazır değil',
      description: 'Post düzenleme özelliği yakında eklenecek! 🚀'
    });
  };

  const handleDelete = async () => {
    const result = await deletePost(post.id);
    if (result.success) {
      toast({
        title: 'Post silindi',
        description: 'Post başarıyla silindi.'
      });
    } else {
      toast({
        title: 'Hata',
        description: result.error || 'Post silinemedi.',
        variant: 'destructive'
      });
    }
  };

  const handleDuplicate = () => {
    toast({
      title: '🚧 Bu özellik henüz hazır değil',
      description: 'Post kopyalama özelliği yakında eklenecek! 🚀'
    });
  };

  const handleAnalytics = () => {
    toast({
      title: '🚧 Bu özellik henüz hazır değil',
      description: 'Post analitikleri yakında eklenecek! 🚀'
    });
  };

  if (viewMode === 'list') {
    return (
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              {post.media && post.media.length > 0 && (
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  <img 
                    src={post.media[0]} 
                    alt="Post media"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate mb-1">
                  {post.content.substring(0, 80)}...
                </p>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    {post.platforms.map(platform => {
                      const PlatformIcon = platformIcons[platform];
                      return PlatformIcon ? <PlatformIcon key={platform} className="w-4 h-4" /> : null;
                    })}
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(post.scheduledDate).toLocaleDateString('tr-TR')}
                    </span>
                  </div>
                  
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${statusInfo.color}`}>
                    <StatusIcon className="w-3 h-3" />
                    <span>{statusInfo.label}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleEdit}>
                  <Edit className="mr-2 h-4 w-4" />
                  Düzenle
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDuplicate}>
                  <Copy className="mr-2 h-4 w-4" />
                  Çoğalt
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleAnalytics}>
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Analitikleri Gör
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDelete} className="text-red-600" disabled={isDeleting}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Sil
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      {post.media && post.media.length > 0 && (
        <div className="aspect-video bg-muted">
          <img 
            src={post.media[0]} 
            alt="Post media"
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <CardContent className="p-4 space-y-3">
        <p className="text-sm h-10 overflow-hidden">
          {post.content}
        </p>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 h-3" />
            <span>
              {new Date(post.scheduledDate).toLocaleDateString('tr-TR')}
            </span>
          </div>
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${statusInfo.color}`}>
            <StatusIcon className="w-3 h-3" />
            <span>{statusInfo.label}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between border-t pt-3">
          <div className="flex items-center space-x-2">
            {post.platforms.map(platform => {
              const PlatformIcon = platformIcons[platform];
              return PlatformIcon ? <PlatformIcon key={platform} className="w-4 h-4 text-muted-foreground" /> : null;
            })}
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleEdit}>
                <Edit className="mr-2 h-4 w-4" />
                Düzenle
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleDuplicate}>
                <Copy className="mr-2 h-4 w-4" />
                Çoğalt
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleAnalytics}>
                <BarChart3 className="mr-2 h-4 w-4" />
                Analitikleri Gör
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleDelete} className="text-red-600" disabled={isDeleting}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Sil
                </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}

function PostsPage() {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const { posts, getPosts, isLoading } = usePostsStore();
  const { toast } = useToast();

  useEffect(() => {
    getPosts();
  }, [getPosts]);

  const handleFilter = () => {
    toast({
      title: '🚧 Bu özellik henüz hazır değil',
      description: 'Filtreleme özelliği yakında eklenecek! 🚀'
    });
  };

  const filteredPosts = (status) => {
    let filtered = status === 'all' ? posts : posts.filter(p => p.status === status);
    
    if (searchTerm) {
      filtered = filtered.filter(p => p.content.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    
    return filtered;
  };

  const renderContent = (status) => {
    const currentPosts = filteredPosts(status);

    if (isLoading && currentPosts.length === 0) {
      return (
        <div className="text-center py-16">
          <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary animate-spin" />
          <p className="text-muted-foreground">Postlar yükleniyor...</p>
        </div>
      );
    }

    if (currentPosts.length === 0) {
      return (
        <div className="text-center py-16">
          <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-xl font-semibold mb-2">
            Bu kategoride post bulunamadı
          </h3>
          <p className="text-muted-foreground">
            Filtrelerinizi değiştirmeyi veya yeni bir post oluşturmayı deneyin.
          </p>
        </div>
      );
    }

    return (
      <div className={
        viewMode === 'grid'
          ? 'grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          : 'space-y-4'
      }>
        {currentPosts.map(post => (
          <PostCard key={post.id} post={post} viewMode={viewMode} />
        ))}
      </div>
    );
  };

  return (
    <>
      <Helmet>
        <title>Postlar - SocialHub</title>
        <meta name="description" content="Tüm postlarınızı görüntüleyin, yönetin ve filtreleyin." />
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold">Post Yönetimi</h1>
          <p className="text-muted-foreground mt-2">
            Tüm postlarınızı tek bir yerden yönetin
          </p>
        </motion.div>

        {/* Filters and Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex-1 w-full md:max-w-sm relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Postlarda ara..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={handleFilter}>
              <Filter className="w-4 h-4 mr-2" />
              Filtrele
            </Button>
            
            <div className="flex items-center bg-muted p-1 rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="icon"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="icon"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Posts Tabs and Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5">
              <TabsTrigger value="all">Tümü</TabsTrigger>
              <TabsTrigger value="scheduled">Zamanlanmış</TabsTrigger>
              <TabsTrigger value="published">Yayınlanmış</TabsTrigger>
              <TabsTrigger value="failed">Başarısız</TabsTrigger>
              <TabsTrigger value="draft">Taslaklar</TabsTrigger>
            </TabsList>
            
            {['all', 'scheduled', 'published', 'failed', 'draft'].map(status => (
              <TabsContent key={status} value={status}>
                {renderContent(status)}
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </>
  );
}

export default PostsPage;