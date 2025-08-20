import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
 
export const contentType = 'image/png'
export const size = {
  width: 32,
  height: 32,
}
 
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '6px',
        }}
      >
        <span style={{ fontSize: '20px', color: 'white' }}>📈</span>
      </div>
    ),
    {
      ...size,
    }
  )
}
