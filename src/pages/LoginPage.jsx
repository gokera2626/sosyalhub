import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { useAuthStore } from '@/store/authStore';
import { Zap, Github, Mail, Loader2 } from 'lucide-react';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const { login, isLoading } = useAuthStore();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({
        title: 'Hata',
        description: 'Lütfen tüm alanları doldurun.',
        variant: 'destructive'
      });
      return;
    }

    const result = await login(email, password);
    
    if (result.success) {
      toast({
        title: 'Başarılı!',
        description: 'Giriş yapıldı, yönlendiriliyorsunuz...'
      });
      navigate('/dashboard');
    } else {
      toast({
        title: 'Giriş Başarısız',
        description: result.error || 'Bir hata oluştu.',
        variant: 'destructive'
      });
    }
  };

  const handleSocialLogin = (provider) => {
    toast({
      title: '🚧 Bu özellik henüz hazır değil',
      description: 'Sosyal medya girişi yakında eklenecek! 🚀'
    });
  };

  return (
    <>
      <Helmet>
        <title>Giriş Yap - SocialHub</title>
        <meta name="description" content="SocialHub hesabınıza giriş yapın ve sosyal medya yönetiminize devam edin." />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center p-4 gradient-bg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="glass-effect border-white/20">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
              </div>
              <CardTitle className="text-2xl text-white">Hoş Geldiniz</CardTitle>
              <CardDescription className="text-white/80">
                Hesabınıza giriş yapın
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="ornek@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-white">Şifre</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={setRememberMe}
                      className="border-white/20 data-[state=checked]:bg-white data-[state=checked]:text-primary"
                    />
                    <Label htmlFor="remember" className="text-sm text-white/80">
                      Beni hatırla
                    </Label>
                  </div>
                  
                  <Link 
                    to="/forgot-password" 
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    Şifremi unuttum?
                  </Link>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-white text-primary hover:bg-white/90"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Giriş yapılıyor...
                    </>
                  ) : (
                    'Giriş Yap'
                  )}
                </Button>
              </form>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/20" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-transparent px-2 text-white/60">
                    veya
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  onClick={() => handleSocialLogin('google')}
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Google
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleSocialLogin('github')}
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </Button>
              </div>
              
              <div className="text-center">
                <span className="text-white/80 text-sm">
                  Hesabınız yok mu?{' '}
                  <Link 
                    to="/register" 
                    className="text-white hover:underline font-medium"
                  >
                    Kayıt olun
                  </Link>
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
}

export default LoginPage;