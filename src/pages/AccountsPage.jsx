import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { useAccountsStore } from '@/store/accountsStore';
import { 
  Plus, 
  Instagram, 
  Twitter, 
  Facebook, 
  Linkedin, 
  Youtube,
  Users,
  CheckCircle,
  XCircle,
  Trash2,
  Loader2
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

function AccountCard({ account }) {
  const { deleteAccount, isLoading } = useAccountsStore();
  const { toast } = useToast();
  const Icon = platformIcons[account.platform];

  const handleRemove = async () => {
    const result = await deleteAccount(account.id);
    if (result.success) {
      toast({
        title: 'Hesap kaldırıldı',
        description: `${account.platform} hesabı kaldırıldı.`
      });
    } else {
      toast({
        title: 'Hata',
        description: result.error || 'Hesap kaldırılamadı.',
        variant: 'destructive'
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="h-full">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${platformColors[account.platform]}`}>
                {Icon && <Icon className="w-6 h-6 text-white" />}
              </div>
              <div>
                <CardTitle className="text-lg capitalize">{account.platform}</CardTitle>
                <CardDescription>{account.username}</CardDescription>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {account.status === 'connected' ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <img 
              src={account.avatar} 
              alt={account.name}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="font-medium">{account.name}</p>
              <p className="text-sm text-muted-foreground">
                {(account.followers || 0).toLocaleString()} takipçi
              </p>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Durum:</span>
            <span className={`font-medium ${
              account.status === 'connected' ? 'text-green-600' : 'text-red-600'
            }`}>
              {account.status === 'connected' ? 'Bağlı' : 'Bağlantı Kesildi'}
            </span>
          </div>
          
          <div className="flex space-x-2">
            <Button 
              variant="destructive" 
              size="sm"
              onClick={handleRemove}
              disabled={isLoading}
              className="flex-1"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Kaldır
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function AddAccountDialog() {
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState('');
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const { addAccount, isLoading } = useAccountsStore();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!platform || !credentials.username || !credentials.password) {
      toast({
        title: 'Hata',
        description: 'Lütfen tüm alanları doldurun.',
        variant: 'destructive'
      });
      return;
    }

    const accountData = {
      platform,
      username: credentials.username,
      password: credentials.password,
    };

    const result = await addAccount(accountData);
    
    if (result.success) {
      toast({
        title: 'Hesap bağlandı!',
        description: `${platform} hesabınız başarıyla bağlandı.`
      });
      setOpen(false);
      setPlatform('');
      setCredentials({ username: '', password: '' });
    } else {
      toast({
        title: 'Bağlantı başarısız',
        description: result.error || 'Hesap bağlanırken bir hata oluştu.',
        variant: 'destructive'
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gradient-bg hover:opacity-90">
          <Plus className="w-4 h-4 mr-2" />
          Hesap Ekle
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Yeni Hesap Ekle</DialogTitle>
          <DialogDescription>
            Sosyal medya hesabınızı bağlayın
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="platform">Platform</Label>
            <Select value={platform} onValueChange={setPlatform}>
              <SelectTrigger>
                <SelectValue placeholder="Platform seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="twitter">Twitter</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="linkedin">LinkedIn</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="username">Kullanıcı Adı</Label>
            <Input
              id="username"
              placeholder="@kullaniciadi"
              value={credentials.username}
              onChange={(e) => setCredentials(prev => ({ 
                ...prev, 
                username: e.target.value 
              }))}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Şifre</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={credentials.password}
              onChange={(e) => setCredentials(prev => ({ 
                ...prev, 
                password: e.target.value 
              }))}
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Bağlanıyor...
              </>
            ) : (
              'Hesabı Bağla'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function AccountsPage() {
  const { accounts, getAccounts, isLoading } = useAccountsStore();

  useEffect(() => {
    getAccounts();
  }, [getAccounts]);

  return (
    <>
      <Helmet>
        <title>Hesaplar - SocialHub</title>
        <meta name="description" content="Sosyal medya hesaplarınızı yönetin ve yeni hesaplar ekleyin." />
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold">Bağlı Hesaplar</h1>
            <p className="text-muted-foreground mt-2">
              Sosyal medya hesaplarınızı yönetin ve yeni hesaplar ekleyin
            </p>
          </div>
          
          <AddAccountDialog />
        </motion.div>

        {/* Accounts Grid */}
        {isLoading && accounts.length === 0 ? (
          <div className="text-center py-16">
            <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary animate-spin" />
            <p className="text-muted-foreground">Hesaplar yükleniyor...</p>
          </div>
        ) : accounts.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {accounts.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center py-16"
          >
            <Users className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-xl font-semibold mb-2">Henüz bağlı hesap yok</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Sosyal medya hesaplarınızı bağlayarak içeriklerinizi tek yerden yönetmeye başlayın.
            </p>
            <AddAccountDialog />
          </motion.div>
        )}
      </div>
    </>
  );
}

export default AccountsPage;