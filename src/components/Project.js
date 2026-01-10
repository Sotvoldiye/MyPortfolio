"use client";
import * as React from "react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { blue, green, red } from "@mui/material/colors";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import Link from "next/link";
({ theme }) => ({
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: "rotate(0deg)",
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: "rotate(180deg)",
      },
    },
  ],
});
export default function Project() {
  return (
    <div className="w-full mb-4 px-4">
      <h2 className="text-xl mb-4">Projects</h2>
      <div className="grid grid-rows-2 grid-cols-2 sm:grid sm:grid-cols-3 items-center justify-between gap-3">
        <Card className="" sx={{ maxWidth: 245, boxShadow: 4 }}>
          <CardHeader
            avatar={
              <Avatar
                sx={{ bgcolor: green[500], fontFamily: "monospace" }}
                aria-label="recipe"
              >
                IM
              </Avatar>
            }
            action={
              <Link href="https://ixlos-magnit.uz/">
                {" "}
                <IconButton aria-label="settings">
                  <ArrowOutwardIcon />{" "}
                </IconButton>
              </Link>
            }
            title={"Ixlos"}
            subheader={"Online do'kon"}
            titleTypographyProps={{ sx: { fontFamily: "monospace" } }}
            subheaderTypographyProps={{ sx: { fontFamily: "monospace" } }}
          />
          <CardMedia
            component="img"
            height="194"
            image="/image/ixlos-magnit.png"
            alt="Ixlos Magnit"
          />
          <CardContent>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontFamily: "monospace",
                display: "-webkit-box",
                WebkitLineClamp: 8, // faqat 3 qator chiqadi
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              A modern e-commerce platform that allows users to browse and
              purchase products online. Provides a reliable and convenient
              shopping experience.
            </Typography>
          </CardContent>
        </Card>
        <Card className="" sx={{ maxWidth: 245, boxShadow: 4 }}>
          <CardHeader
            avatar={
              <Avatar
                sx={{ bgcolor: blue[500], fontFamily: "monospace" }}
                aria-label="recipe"
              >
                F
              </Avatar>
            }
            action={
              <Link href="https://finance-two-mu.vercel.app/">
                {" "}
                <IconButton aria-label="settings">
                  <ArrowOutwardIcon />{" "}
                </IconButton>
              </Link>
            }
            title={"Finance"}
            subheader={"Online hamyon"}
            titleTypographyProps={{ sx: { fontFamily: "monospace" } }}
            subheaderTypographyProps={{ sx: { fontFamily: "monospace" } }}
          />
          <CardMedia
            component="img"
            height="194"
            image="/image/finance.png"
            alt="Finance"
          />
          <CardContent>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontFamily: "monospace",
                display: "-webkit-box",
                WebkitLineClamp: 8, // faqat 3 qator chiqadi
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              A web application designed for personal finance management. Helps
              users track income and expenses, monitor balance, and plan their
              financial activities effectively.
            </Typography>
          </CardContent>
        </Card>
        <Card className="" sx={{ maxWidth: 245, boxShadow: 4 }}>
          <CardHeader
            avatar={
              <Avatar
                sx={{ bgcolor: blue[500], fontFamily: "monospace" }}
                aria-label="recipe"
              >
                O
              </Avatar>
            }
            action={
              <Link href="https://ob-havo-three.vercel.app/">
                {" "}
                <IconButton aria-label="settings">
                  <ArrowOutwardIcon />{" "}
                </IconButton>
              </Link>
            }
            title={"Ob Havo"}
            subheader={"Kunlik ob havo"}
            titleTypographyProps={{ sx: { fontFamily: "monospace" } }}
            subheaderTypographyProps={{ sx: { fontFamily: "monospace" } }}
          />
          <CardMedia
            component="img"
            height="194"
            image="/image/obhavo1.png"
            alt="Ob havo"
          />
          <CardContent>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontFamily: "monospace",
                display: "-webkit-box",
                WebkitLineClamp: 8, // faqat 3 qator chiqadi
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              A simple and user-friendly weather app that provides daily
              forecasts for different cities. Stands out with its minimalistic
              design and fast access to accurate weather data.
            </Typography>
          </CardContent>
        </Card>
        <Card className="" sx={{ maxWidth: 245, boxShadow: 4 }}>
          <CardHeader
            avatar={
              <Avatar
                sx={{ bgcolor: "#377CD1", fontFamily: "monospace" }}
                aria-label="recipe"
              >
                LA
              </Avatar>
            }
            action={
              <Link href="https://logistar.uz/">
                {" "}
                <IconButton aria-label="settings">
                  <ArrowOutwardIcon />{" "}
                </IconButton>
              </Link>
            }
            title={"Logistar"}
            subheader={"Academy erp system"}
            titleTypographyProps={{ sx: { fontFamily: "monospace" } }}
            subheaderTypographyProps={{ sx: { fontFamily: "monospace" } }}
          />
          <CardMedia
            component="img"
            height="194"
            image="/image/logistarAc.jpg"
            alt="Finance"
          />
          <CardContent>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontFamily: "monospace",
                display: "-webkit-box",
                WebkitLineClamp: 8, // faqat 3 qator chiqadi
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              Students can track their grades online, complete assignments, and
              update their personal information.
            </Typography>
          </CardContent> 
        </Card>
      </div>
    </div>
  );
}
