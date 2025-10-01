import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { usePostsStore } from '@/store/postsStore';
import { useAccountsStore } from '@/store/accountsStore';
import { uploadMedia } from '@/lib/utils';
import { 
  Instagram, 
  Twitter, 
  Facebook, 
  Linkedin, 
  Youtube,
  Upload,
  X,
  Calendar,
  Send,
  Save,
  Image as ImageIcon,
  Loader2
} from 'lucide-react';

const platformIcons = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube
};

const platformLimits = {
  instagram: 2200,
  twitter: 280,
  facebook: 63206,
  linkedin: 3000,
  youtube: 5000
};

function PlatformSelector({ selectedPlatforms, onPlatformChange, connectedAccounts }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Platform Seçimi</CardTitle>
        <CardDescription>
          Postunuzu paylaşmak istediğiniz platformları seçin
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {connectedAccounts.map((account) => {
          const Icon = platformIcons[account.platform];
          const isSelected = selectedPlatforms.includes(account.id);
          const limit = platformLimits[account.platform];
          
          return (
            <div key={account.id} className="flex items-center space-x-3 p-3 rounded-lg border">
              <Checkbox
                id={account.id}
                checked={isSelected}
                onCheckedChange={(checked) => onPlatformChange(account.id, checked)}
              />
              <div className="flex items-center space-x-3 flex-1">
                {Icon && <Icon className="w-5 h-5" />}
                <div>
                  <p className="font-medium capitalize">{account.platform}</p>
                  <p className="text-sm text-muted-foreground">
                    {account.username} • {limit} karakter limiti
                  </p>
                </div>
              </div>
            </div>
          );
        })}
        
        {connectedAccounts.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>Henüz bağlı hesap yok</p>
            <p className="text-sm">Önce hesap bağlamanız gerekiyor</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function MediaUploader({ media, onMediaChange, onUploadingChange }) {
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setIsUploading(true);
    onUploadingChange(true);

    const uploadPromises = files.map(async (file) => {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        toast({
          title: 'Dosya çok büyük',
          description: `${file.name} 10MB'dan küçük olmalıdır.`,
          variant: 'destructive'
        });
        return null;
      }
      try {
        const result = await uploadMedia(file);
        return {
          id: Date.now() + Math.random(),
          url: result.url,
          type: file.type.startsWith('image/') ? 'image' : 'video',
          name: file.name
        };
      } catch (error) {
        toast({
          title: 'Yükleme Hatası',
          description: `${file.name} yüklenemedi: ${error.message}`,
          variant: 'destructive'
        });
        return null;
      }
    });

    const uploadedMedia = (await Promise.all(uploadPromises)).filter(Boolean);
    onMediaChange([...media, ...uploadedMedia]);
    setIsUploading(false);
    onUploadingChange(false);
  };

  const removeMedia = (id) => {
    onMediaChange(media.filter(item => item.id !== id));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Medya Dosyaları</CardTitle>
        <CardDescription>
          Resim ve video dosyalarınızı yükleyin
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
          <input
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleFileUpload}
            className="hidden"
            id="media-upload"
            disabled={isUploading}
          />
          <label htmlFor="media-upload" className={`cursor-pointer ${isUploading ? 'opacity-50' : ''}`}>
            {isUploading ? (
              <Loader2 className="w-12 h-12 mx-auto mb-4 text-primary animate-spin" />
            ) : (
              <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            )}
            <p className="text-lg font-medium mb-2">
              {isUploading ? 'Yükleniyor...' : 'Dosyaları sürükleyin veya tıklayın'}
            </p>
            <p className="text-sm text-muted-foreground">
              PNG, JPG, GIF, MP4 (Max 10MB)
            </p>
          </label>
        </div>
        
        {media.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {media.map((item) => (
              <div key={item.id} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                  {item.type === 'image' ? (
                    <img 
                      src={item.url} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeMedia(item.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PlatformPreview({ content, platform, media }) {
  const Icon = platformIcons[platform];
  
  const getPreviewStyle = () => {
    switch (platform) {
      case 'instagram':
        return 'bg-gradient-to-br from-purple-500 to-pink-500';
      case 'twitter':
        return 'bg-blue-500';
      case 'facebook':
        return 'bg-blue-600';
      case 'linkedin':
        return 'bg-blue-700';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="border rounded-lg p-4 space-y-3">
      <div className="flex items-center space-x-2">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getPreviewStyle()}`}>
          {Icon && <Icon className="w-4 h-4 text-white" />}
        </div>
        <span className="font-medium capitalize">{platform}</span>
      </div>
      
      {media.length > 0 && (
        <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
          <img src={media[0].url} alt="preview" className="max-h-full max-w-full" />
        </div>
      )}
      
      <div className="text-sm whitespace-pre-wrap">
        {content || (
          <span className="text-muted-foreground italic">
            İçerik önizlemesi burada görünecek...
          </span>
        )}
      </div>
    </div>
  );
}

function CreatePostPage() {
  const [content, setContent] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [media, setMedia] = useState([]);
  const [scheduleType, setScheduleType] = useState('now');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [firstComment, setFirstComment] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  
  const { createPost, isLoading } = usePostsStore();
  const { getConnectedAccounts } = useAccountsStore();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const connectedAccounts = getConnectedAccounts();

  const handlePlatformChange = (accountId, checked) => {
    if (checked) {
      setSelectedPlatforms([...selectedPlatforms, accountId]);
    } else {
      setSelectedPlatforms(selectedPlatforms.filter(id => id !== accountId));
    }
  };

  const getCharacterCount = () => {
    if (selectedPlatforms.length === 0) return 0;
    const selectedAccounts = connectedAccounts.filter(acc => selectedPlatforms.includes(acc.id));
    if (selectedAccounts.length === 0) return 0;
    const minLimit = Math.min(...selectedAccounts.map(p => platformLimits[p.platform]));
    return `${content.length}/${minLimit}`;
  };

  const isOverLimit = () => {
    if (selectedPlatforms.length === 0) return false;
    const selectedAccounts = connectedAccounts.filter(acc => selectedPlatforms.includes(acc.id));
    if (selectedAccounts.length === 0) return false;
    const minLimit = Math.min(...selectedAccounts.map(p => platformLimits[p.platform]));
    return content.length > minLimit;
  };

  const handleSubmit = async (type) => {
    if (!content.trim()) {
      toast({ title: 'Hata', description: 'Post içeriği boş olamaz.', variant: 'destructive' });
      return;
    }

    if (selectedPlatforms.length === 0) {
      toast({ title: 'Hata', description: 'En az bir platform seçmelisiniz.', variant: 'destructive' });
      return;
    }

    if (isOverLimit()) {
      toast({ title: 'Hata', description: 'İçerik karakter limitini aşıyor.', variant: 'destructive' });
      return;
    }

    let scheduledDate = new Date().toISOString();
    
    if (scheduleType === 'schedule') {
      if (!scheduleDate || !scheduleTime) {
        toast({ title: 'Hata', description: 'Lütfen bir tarih ve saat seçin.', variant: 'destructive' });
        return;
      }
      const scheduledDateTime = new Date(`${scheduleDate}T${scheduleTime}`);
      if (scheduledDateTime <= new Date()) {
        toast({ title: 'Hata', description: 'Zamanlama tarihi gelecekte olmalıdır.', variant: 'destructive' });
        return;
      }
      scheduledDate = scheduledDateTime.toISOString();
    }

    const postData = {
      integrationIds: selectedPlatforms,
      content,
      media: media.map(m => m.url),
      options: {
        instagram: {
          firstComment: firstComment || undefined
        }
      },
      scheduledAt: scheduledDate,
      status: type === 'draft' ? 'draft' : (scheduleType === 'now' ? 'scheduled' : 'scheduled')
    };

    const result = await createPost(postData);
    
    if (result.success) {
      toast({
        title: type === 'draft' ? 'Taslak kaydedildi!' : 'Post oluşturuldu!',
        description: scheduleType === 'now' 
          ? 'Post başarıyla paylaşıma alındı.' 
          : 'Post zamanlandı ve belirtilen saatte paylaşılacak.'
      });
      navigate('/posts');
    } else {
      toast({
        title: 'Hata',
        description: result.error || 'Post oluşturulurken bir hata oluştu.',
        variant: 'destructive'
      });
    }
  };

  const selectedAccountPlatforms = connectedAccounts
    .filter(acc => selectedPlatforms.includes(acc.id))
    .map(acc => acc.platform);

  return (
    <>
      <Helmet>
        <title>Post Oluştur - SocialHub</title>
        <meta name="description" content="Yeni sosyal medya postu oluşturun ve zamanlayin." />
      </Helmet>

      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl font-bold">Post Oluştur</h1>
          <p className="text-muted-foreground mt-2">
            Yeni içerik oluşturun ve sosyal medya hesaplarınızda paylaşın
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <PlatformSelector
              selectedPlatforms={selectedPlatforms}
              onPlatformChange={handlePlatformChange}
              connectedAccounts={connectedAccounts}
            />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>İçerik Editörü</CardTitle>
                <CardDescription>Post içeriğinizi yazın ve düzenleyin</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="content">Post İçeriği</Label>
                    <span className={`text-sm ${isOverLimit() ? 'text-red-500' : 'text-muted-foreground'}`}>
                      {getCharacterCount()}
                    </span>
                  </div>
                  <Textarea id="content" placeholder="Bugün ne paylaşmak istiyorsunuz?" value={content} onChange={(e) => setContent(e.target.value)} className="min-h-[120px] resize-none" />
                </div>
                {selectedAccountPlatforms.includes('instagram') && (
                  <div className="space-y-2">
                    <Label htmlFor="firstComment">İlk Yorum (Instagram)</Label>
                    <Input id="firstComment" placeholder="İlk yorum olarak eklenecek metin..." value={firstComment} onChange={(e) => setFirstComment(e.target.value)} />
                  </div>
                )}
              </CardContent>
            </Card>

            <MediaUploader media={media} onMediaChange={setMedia} onUploadingChange={setIsUploading} />

            {selectedPlatforms.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Platform Önizlemeleri</CardTitle>
                  <CardDescription>Postunuzun farklı platformlarda nasıl görüneceğini inceleyin</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue={selectedAccountPlatforms[0]} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
                      {selectedAccountPlatforms.map((platform) => (
                        <TabsTrigger key={platform} value={platform} className="capitalize">{platform}</TabsTrigger>
                      ))}
                    </TabsList>
                    {selectedAccountPlatforms.map((platform) => (
                      <TabsContent key={platform} value={platform}>
                        <PlatformPreview content={content} platform={platform} media={media} />
                      </TabsContent>
                    ))}
                  </Tabs>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Zamanlama</CardTitle>
                <CardDescription>Postunuzu hemen paylaşın veya daha sonra için zamanlayın</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="now" name="schedule" value="now" checked={scheduleType === 'now'} onChange={(e) => setScheduleType(e.target.value)} />
                    <Label htmlFor="now">Şimdi Paylaş</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="schedule" name="schedule" value="schedule" checked={scheduleType === 'schedule'} onChange={(e) => setScheduleType(e.target.value)} />
                    <Label htmlFor="schedule">Zamanla</Label>
                  </div>
                </div>
                {scheduleType === 'schedule' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Tarih</Label>
                      <Input id="date" type="date" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Saat</Label>
                      <Input id="time" type="time" value={scheduleTime} onChange={(e) => setScheduleTime(e.target.value)} />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => handleSubmit('draft')} variant="outline" disabled={isLoading || isUploading} className="flex-1">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Taslak Kaydet
              </Button>
              <Button onClick={() => handleSubmit('post')} disabled={isLoading || isUploading || !content.trim() || selectedPlatforms.length === 0} className="flex-1 gradient-bg hover:opacity-90">
                {isLoading || isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : (scheduleType === 'now' ? <Send className="mr-2 h-4 w-4" /> : <Calendar className="mr-2 h-4 w-4" />)}
                {scheduleType === 'now' ? 'Hemen Paylaş' : 'Postu Zamanla'}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default CreatePostPage;