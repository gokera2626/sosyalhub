
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/components/ui/use-toast';
import { useAuthStore } from '@/store/authStore';
import { 
  User, 
  Bell, 
  Users, 
  CreditCard, 
  Save, 
  Upload,
  Loader2
} from 'lucide-react';

function ProfileSettings() {
  const { user, updateUser, isLoading } = useAuthStore();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const { toast } = useToast();

  const handleSave = () => {
    updateUser({ name, email });
    toast({
      title: 'Profil güncellendi',
      description: 'Değişiklikler başarıyla kaydedildi.'
    });
  };

  const handleAvatarUpload = () => {
    toast({
      title: '🚧 Bu özellik henüz hazır değil',
      description: 'Avatar yükleme özelliği yakında eklenecek! 🚀'
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profil Ayarları</CardTitle>
        <CardDescription>Kişisel bilgilerinizi güncelleyin</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center space-x-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={user?.avatar} alt={user?.name} />
            <AvatarFallback>{user?.name?.charAt(0)?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <Button variant="outline" onClick={handleAvatarUpload}>
            <Upload className="w-4 h-4 mr-2" />
            Avatar Yükle
          </Button>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="name">Ad Soyad</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        
        <Button onClick={handleSave} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          Değişiklikleri Kaydet
        </Button>
      </CardContent>
    </Card>
  );
}

function NotificationsSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bildirim Ayarları</CardTitle>
        <CardDescription>Hangi bildirimleri almak istediğinizi seçin</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-3 border rounded-lg">
          <div>
            <p className="font-medium">Email Bildirimleri</p>
            <p className="text-sm text-muted-foreground">Önemli güncellemeler için</p>
          </div>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between p-3 border rounded-lg">
          <div>
            <p className="font-medium">Push Bildirimleri</p>
            <p className="text-sm text-muted-foreground">Anlık uyarılar için</p>
          </div>
          <Switch />
        </div>
        <div className="flex items-center justify-between p-3 border rounded-lg">
          <div>
            <p className="font-medium">Haftalık Rapor</p>
            <p className="text-sm text-muted-foreground">Performans özetiniz</p>
          </div>
          <Switch defaultChecked />
        </div>
      </CardContent>
    </Card>
  );
}

function TeamSettings() {
  const { toast } = useToast();
  const teamMembers = [
    { id: 1, name: 'Demo Kullanıcı', email: 'demo@example.com', role: 'Sahip' },
    { id: 2, name: 'Jane Doe', email: 'jane@example.com', role: 'Admin' },
    { id: 3, name: 'John Smith', email: 'john@example.com', role: 'Üye' },
  ];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Ekip Yönetimi</CardTitle>
          <CardDescription>Ekip üyelerinizi davet edin ve yönetin</CardDescription>
        </div>
        <Button onClick={() => toast({ title: '🚧 Bu özellik henüz hazır değil' })}>
          Üye Davet Et
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {teamMembers.map(member => (
            <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src={`https://ui-avatars.com/api/?name=${member.name}`} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.email}</p>
                </div>
              </div>
              <div className="text-sm font-medium">{member.role}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function BillingSettings() {
  const { toast } = useToast();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fatura ve Plan</CardTitle>
        <CardDescription>Mevcut planınızı yönetin ve fatura bilgilerinizi güncelleyin</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Card className="bg-primary/10">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Mevcut Plan</p>
              <p className="text-2xl font-bold">Pro Plan</p>
              <p className="text-sm text-muted-foreground">Sonraki fatura: 15 Ekim 2024</p>
            </div>
            <Button onClick={() => toast({ title: '🚧 Bu özellik henüz hazır değil' })}>
              Planı Yükselt
            </Button>
          </CardContent>
        </Card>
        
        <div>
          <h3 className="font-semibold mb-2">Ödeme Yöntemi</h3>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center space-x-3">
              <CreditCard className="w-6 h-6" />
              <p>Visa **** **** **** 4242</p>
            </div>
            <Button variant="outline" onClick={() => toast({ title: '🚧 Bu özellik henüz hazır değil' })}>
              Değiştir
            </Button>
          </div>
        </div>
        
        <div>
          <h3 className="font-semibold mb-2">Fatura Geçmişi</h3>
          <div className="text-center py-8 text-muted-foreground border rounded-lg">
            <p>Henüz fatura yok</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SettingsPage() {
  return (
    <>
      <Helmet>
        <title>Ayarlar - SocialHub</title>
        <meta name="description" content="Hesap, bildirim, ekip ve fatura ayarlarınızı yönetin." />
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold">Ayarlar</h1>
          <p className="text-muted-foreground mt-2">
            Hesabınızı ve tercihlerinizi yönetin
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
              <TabsTrigger value="profile">
                <User className="w-4 h-4 mr-2" /> Profil
              </TabsTrigger>
              <TabsTrigger value="notifications">
                <Bell className="w-4 h-4 mr-2" /> Bildirimler
              </TabsTrigger>
              <TabsTrigger value="team">
                <Users className="w-4 h-4 mr-2" /> Ekip
              </TabsTrigger>
              <TabsTrigger value="billing">
                <CreditCard className="w-4 h-4 mr-2" /> Fatura
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="profile" className="mt-6">
              <ProfileSettings />
            </TabsContent>
            <TabsContent value="notifications" className="mt-6">
              <NotificationsSettings />
            </TabsContent>
            <TabsContent value="team" className="mt-6">
              <TeamSettings />
            </TabsContent>
            <TabsContent value="billing" className="mt-6">
              <BillingSettings />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </>
  );
}

export default SettingsPage;
