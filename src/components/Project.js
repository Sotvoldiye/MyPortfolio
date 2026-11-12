"use client";
import * as React from "react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import CloudOffIcon from "@mui/icons-material/CloudOff";
import LaunchIcon from "@mui/icons-material/Launch";
import CodeIcon from "@mui/icons-material/Code";

import Link from "next/link";

const projects = [
  {
    short: "IM",
    title: "Ixlos",
    subtitle: "Online do'kon",
    link: null, // domen o'chgan
    image: "/image/ixlos-magnit.png",
    alt: "Ixlos Magnit",
    color: "#22c55e",
    text: "A modern e-commerce platform that allows users to browse and purchase products online. Provides a reliable and convenient shopping experience.",
  },
{
  short: "F",
  title: "Finance",
  subtitle: "Online hamyon",
  link: "https://finance-two-mu.vercel.app/",
  image: "/image/finance.png",
  alt: "Finance",
  color: "#377CD1",
  text: "A web application designed for personal finance management. Helps users track income and expenses, monitor balance, and plan their financial activities effectively.",
  note: "🚧 Mobil versiyasi to'liq tayyor emas",
},
  {
    short: "O",
    title: "Ob Havo",
    subtitle: "Kunlik ob havo",
    link: "https://ob-havo-three.vercel.app/",
    image: "/image/obhavo1.png",
    alt: "Ob havo",
    color: "#0ea5e9",
    text: "A simple and user-friendly weather app that provides daily forecasts for different cities. Stands out with its minimalistic design and fast access to accurate weather data.",
  },
  {
    short: "LA",
    title: "Logistar",
    subtitle: "Academy erp system",
    link: null, // domen o'chgan
    image: "/image/logistarAc.jpg",
    alt: "Logistar",
    color: "#9ca3af",
    text: "Students can track their grades online, complete assignments, and update their personal information.",
  },
  {
    short: "CA",
    title: "Cafeine",
    subtitle: "Kafe uchun ilova",
    link: "https://github.com/Sotvoldiye/Kofein", // GitHub
    image: "/image/kofein.png",
    alt: "Cafeine",
    color: "#a16207",
    text: "An app built for cafes and small kitchens to manage orders. Works on a local server.",
  },
  {
    short: "RPS",
    title: "Rock Paper Scissors",
    subtitle: "O'yin",
    link: "https://rock-paper-scissor-dun-five.vercel.app/",
    image: "/image/rock_paper.png", // ⚠️ o'z rasmingiz nomini yozing
    alt: "Rock Paper Scissors",
    color: "#8b5cf6",
    text: "A classic Rock Paper Scissors game where you play against the computer. Simple, fast and fun.",
  },
];
  
const glassCard = {
  maxWidth: 245,
  width: "100%",
  boxShadow: 4,
  bgcolor: "rgba(255,255,255,0.55)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.6)",
  borderRadius: 3,
  transition: "transform 0.25s, box-shadow 0.25s",
  "&:hover": { transform: "translateY(-6px)", boxShadow: 8 },
};

const archivedCard = {
  ...glassCard,
  boxShadow: 1,
  opacity: 0.8,
  "&:hover": { transform: "none", boxShadow: 1 },
};

const iconBtn = {
  color: "#377CD1",
  bgcolor: "rgba(55,124,209,0.12)",
  border: "1px solid rgba(55,124,209,0.25)",
  transition: "all 0.25s",
  "& svg": { transition: "transform 0.25s" },
  "&:hover": { bgcolor: "#377CD1", color: "#fff" },
  "&:hover svg": { transform: "translate(2px,-2px)" },
};

const iconBtnOff = {
  bgcolor: "rgba(148,163,184,0.15)",
  border: "1px solid rgba(148,163,184,0.3)",
  "&.Mui-disabled": { color: "#94a3b8" },
};

const mono = { fontFamily: "monospace" };

export default function Project() {
  return (
    <div className="w-full mb-4 px-4">
      <h2 className="text-xl mb-4">Projects</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 justify-items-center gap-3">
        {projects.map((p) => {
          const archived = !p.link;
          return (
            <Card key={p.title} sx={archived ? archivedCard : glassCard}>
              <CardHeader
                avatar={
                  <Avatar sx={{ bgcolor: p.color, ...mono }}>{p.short}</Avatar>
                }
action={
  archived ? (
<Tooltip title="Sayt ishlamayapti 🔌">
  <span>
    <IconButton disabled aria-label="offline" sx={iconBtnOff}>
      <CloudOffIcon />
    </IconButton>
  </span>
</Tooltip>
  ) : (
   <IconButton
  component={Link}
  href={p.link}
  target="_blank"
  aria-label="open project"
  sx={iconBtn}
>
  {p.link.includes("github.com") ? <CodeIcon /> : <LaunchIcon />}
</IconButton>
  )
}
                title={p.title}
                subheader={p.subtitle}
                titleTypographyProps={{
                  sx: { ...mono, color: archived ? "#4b5563" : "#1e293b" },
                }}
                subheaderTypographyProps={{ sx: mono }}
              />

              <CardMedia
                component="img"
                height="194"
                image={p.image}
                alt={p.alt}
                sx={{
                  borderTop: "1px solid rgba(255,255,255,0.6)",
                  ...(archived && { filter: "grayscale(100%) brightness(0.9)" }),
                }}
              />

              <CardContent>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#475569",
                    ...mono,
                    display: "-webkit-box",
                    WebkitLineClamp: 8,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {p.text}
                </Typography>
                {archived && (
                  <Typography
                    variant="caption"
                    sx={{ ...mono, color: "#6b7280", mt: 1, display: "block" }}
                  >
                    📦 Loyiha to'xtagan
                  </Typography>
                )}
                {p.note && (
  <Typography
    variant="caption"
    sx={{ ...mono, color: "#b45309", mt: 1, display: "block" }}
  >
    {p.note}
  </Typography>
)}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}