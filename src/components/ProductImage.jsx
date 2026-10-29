import { useEffect, useState } from 'react';

// Картинка приходит через props из данных API. При сбое сети остаётся понятная замена.
export default function ProductImage({ src, title, large = false }) {
  const [failed, setFailed] = useState(false);

  // При переходе к другому товару даём новому URL собственную попытку загрузки.
  useEffect(() => setFailed(false), [src]);

  const className = large ? 'product-image product-image--large' : 'product-image';
  if (!src || failed) {
    return <div className={className + ' product-image--fallback'} role="img" aria-label={'Фотография товара «' + title + '» недоступна'}>
      Изображение недоступно
    </div>;
  }

  return <div className={className}>
    <img src={src} alt={'Фотография товара «' + title + '»'} loading={large ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
  </div>;
}
