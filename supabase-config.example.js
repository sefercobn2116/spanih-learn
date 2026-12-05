// Supabase yapılandırma şablonu.
// Bu dosyayı supabase-config.js olarak kopyalayıp kendi Supabase proje değerlerinizi doldurun.
// supabase-config.js .gitignore ile takip dışı bırakılmıştır ve asla commit edilmemeli.
//
// GitHub Actions ortamında supabase-config.js derleme anı SUPABASE_URL ve
// SUPABASE_ANON_KEY depos sırrından (GitHub Secrets) dinamik olarak üretilir.
window.SUPABASE_CONFIG = {
  url: 'https://YOUR-PROJECT.supabase.co',
  anonKey: 'YOUR-PUBLISHABLE-OR-ANON-KEY'
};
